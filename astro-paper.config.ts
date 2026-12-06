import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://cited.online/",
    title: "Cited",
    description:
      "Practical guides on AI search visibility, content strategy, and getting cited by ChatGPT and Google AI Overviews.",
    author: "Your Name",
    profile: "https://cited.online/about/",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Kolkata",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/your-username/cited/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "x", url: "https://x.com/yourhandle" },
    { name: "linkedin", url: "https://www.linkedin.com/in/yourhandle/" },
    { name: "mail", url: "mailto:hello@cited.online" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "linkedin", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
