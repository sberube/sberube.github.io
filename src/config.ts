export const SITE = {
  website: "https://devbites.info/", // replace this with your deployed domain
  author: "Simon Berube",
  profile: "https://www.linkedin.com/in/simonberube/",
  desc: "Simon Berube, Cloud Infrastructure Technical Lead. I design and deliver cloud systems built to last, from large IoT platforms to resilient distributed architectures.",
  title: "Simon Berube | devbites.info",
  ogImage: "og.png",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 6,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: false,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "https://github.com/sberube/sberube.github.io/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "America/Toronto", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;