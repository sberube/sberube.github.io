// The devbites mark (same shapes as public/favicon.svg), as satori nodes
export default function mark(size, color) {
  const line = (d, stroke) => ({
    type: "path",
    props: { d, fill: "none", stroke, strokeWidth: 7.5, strokeLinecap: "round", strokeLinejoin: "round" },
  });
  const crumb = (cx, cy, r) => ({ type: "circle", props: { cx, cy, r, fill: color } });

  return {
    type: "svg",
    props: {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      children: [line("M8 14L30 32L8 50", color), line("M36 50H58", "#eaedf3"), crumb(41, 17, 5), crumb(52, 25, 3.5), crumb(53, 11, 2.5)],
    },
  };
}
