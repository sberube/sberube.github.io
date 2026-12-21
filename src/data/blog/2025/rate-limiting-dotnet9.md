---
author: Simon B.
pubDatetime: 2025-09-20T15:00:00.000-04:00
modDatetime: 2026-12-14T12:00:00.000-05:00
title: Practical Rate Limiting in .NET 9 (Fixed & Beyond)
featured: false
tags:
  - dotnet
  - webapi
  - resiliency
  - rate-limiting
description: Implement fixed and per-partition rate limiting in .NET 9 with rejection handling, observability, and trade-offs.
---

> Update (2026-12-14): Fixed the code samples. No extra package is needed, and the global + per-client setup now uses a chained `GlobalLimiter`.

## Table of contents

Rate limiting protects shared resources, constrains abusive or buggy clients, and smooths burst traffic. .NET 9 ships mature middleware abstractions over multiple limiter strategies so you can enforce fairness without building custom throttling infrastructure.

> Goal: Demonstrate a production-leaning baseline you can extend—NOT just a “hello world” limiter.

## 1. Context
Imagine a public JSON endpoint receiving unpredictable client bursts. Downstream dependencies (DB, external APIs) show rising p95 latency and thread-pool starvation during spikes. We need a protective layer that is simple, observable, and composable with future policies (auth quotas, per-customer tiers).

## 2. Problem Statement
Without controls: bursts (e.g., 200 reqs in <5s) cause queueing, GC pressure, and elevated error rates. We need:
- A global cap to prevent total saturation.
- A per-client limiter to isolate a noisy tenant.
- Predictable rejection behavior (structured response + Retry-After hint).

## 3. Fixed Window Baseline
Add the fixed window limiter for a quick protective envelope.

The middleware ships with ASP.NET Core (since .NET 7), so there is no package to install.

## 4. Basic Configuration (Fixed Window)
`Program.cs` minimal example:

```csharp
using Microsoft.AspNetCore.RateLimiting;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("fixed", o =>
    {
        o.PermitLimit = 60;                // 60 requests
        o.Window = TimeSpan.FromMinutes(1); // per 1 minute window
        o.QueueLimit = 10;                  // allow short overflow buffering
        o.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;
    });
});

var app = builder.Build();

app.UseRateLimiter(); // Enable the middleware

app.MapGet("/status", () => Results.Ok(new { ok = true }))
   .RequireRateLimiting("fixed");

app.Run();
```

### Explanation
- `PermitLimit` – allowed requests per window.
- `Window` – duration of the fixed bucket.
- `QueueLimit` – temporary overflow buffering before rejection.
- `RequireRateLimiting` – opt an endpoint into the named policy.
- Rejected requests get a `503` by default; the next section switches to `429`.

## 5. Adding Per-Client (Partitioned) Limits
Often one noisy client harms others. Partition by API key or IP, then add a cap for the whole service.

An endpoint only honors one named policy (a second `RequireRateLimiting` replaces the first), so chain both limiters into `GlobalLimiter`. Order matters: with the per-client limiter first, a throttled client doesn't eat into the shared budget.

```csharp
builder.Services.AddRateLimiter(options =>
{
    var perClient = PartitionedRateLimiter.Create<HttpContext, string>(httpContext =>
    {
        var clientKey = httpContext.Request.Headers["X-Api-Key"].FirstOrDefault()
                        ?? httpContext.Connection.RemoteIpAddress?.ToString()
                        ?? "anonymous";

        return RateLimitPartition.GetFixedWindowLimiter(clientKey, _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 30,
            Window = TimeSpan.FromMinutes(1),
            QueueLimit = 5
        });
    });

    var service = PartitionedRateLimiter.Create<HttpContext, string>(_ =>
        RateLimitPartition.GetFixedWindowLimiter("service", _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 500,
            Window = TimeSpan.FromMinutes(1),
            QueueLimit = 50
        }));

    options.GlobalLimiter = PartitionedRateLimiter.CreateChained(perClient, service);

    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.OnRejected = async (context, ct) =>
    {
        if (context.Lease.TryGetMetadata(MetadataName.RetryAfter, out var retryAfter))
        {
            context.HttpContext.Response.Headers.RetryAfter = ((int)retryAfter.TotalSeconds).ToString();
        }

        await context.HttpContext.Response.WriteAsJsonAsync(new
        {
            error = "rate_limit_exceeded",
            detail = "Request limit exceeded. Try again soon."
        }, ct);
    };
});

var app = builder.Build();

app.UseRateLimiter();

app.MapGet("/data", () => "some data");

app.Run();
```

## 6. Strategy Comparison (When to Switch)
| Strategy | Good For | Limitation |
|----------|----------|------------|
| Fixed Window | Simplicity, coarse fairness | Edge-of-window bursts |
| Sliding Window | Smoother enforcement | More bookkeeping |
| Token Bucket | Bursty traffic with refill | Harder to reason about steady rate |
| Concurrency | Limiting simultaneous work | Doesn't cap total request count |

## 7. Failure Modes & Trade-offs
- High queue limits → latency amplification (head-of-line blocking).
- Global-only limiter → a single tenant can consume allocation each window.
- Partitioned limiter with untrusted keys → cardinality explosion (sanitize / bucket unknowns).
- Rejection storm → ensure clients back off (expose `Retry-After`).

## 8. Observability & Metrics
Since .NET 8 the middleware publishes metrics on the `Microsoft.AspNetCore.RateLimiting` meter. Capture:
- Rejections count (tagged by limiter name + partition key).
- Average queue wait time.
- Lease acquisition failures over time (sudden spikes may indicate abuse).
Log *once* per state change, not every rejection.

## 9. Hardening Extensions
- Layer with auth tiers: different limits per subscription level.
- Combine with circuit breakers downstream to avoid cascading failures.
- Emit Prometheus counters (e.g., `rate_limit_rejections_total{limiter="per-client"}`).

## 10. Key Takeaways
- Start with a simple global fixed window; add partitioning when noisy neighbors appear.
- Always expose consistent 429 shape + `Retry-After` header.
- Monitor rejection rate vs success rate; tune before production incidents.
- Queue length > small single digits often signals architectural backpressure needs (consider asynchronous ingestion).

## 11. Next Steps
Explore sliding window or token bucket for smoother distribution, and integrate client-specific budgets tied to billing or plan level.