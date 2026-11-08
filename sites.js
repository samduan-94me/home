/* =====================================================================
   sites.js: the directory shown on home.94me.fyi.

   To add a site, copy a { title, url } line into a section.
     status: "soon"   shows it as "Coming soon" (no live link yet)
     preview: true    shows a live thumbnail of the real site
     emoji: "🦊"      the big symbol on the tile (defaults to the first letter)
     owner: "Kid"     the small label above the title
   Other links work here too: YouTube/Vimeo/Loom videos, GitHub repos,
   Scratch games, Discord/Slack chats, each shown in the right style.
   ===================================================================== */

window.SITE = {
  title: "94me",
  brand: "94me",
  brandSuffix: ".fyi",

  avatar: "94",
  eyebrow: "home.94me.fyi",
  name: "94me",
  role: "A small family of websites by Sam and 94me lovers.",
  bio: "Every site here is plain HTML on GitHub Pages: free to host, easy to copy, and built to learn from.",

  links: [
    { label: "Sam's profile", url: "https://samduan.94me.fyi/", icon: "arrow" },
    { label: "GitHub", url: "https://github.com/samduan-94me" },
  ],

  // chat: { label: "Chat", url: "https://discord.gg/YOUR-INVITE" },

  sections: [
    {
      id: "people",
      title: "People",
      intro: "Personal sites.",
      items: [
        { owner: "Sam", title: "Sam Duan", url: "https://samduan.94me.fyi/", note: "Projects, videos and how to reach me.", emoji: "SD", tags: ["Sam"] },
      ],
    },
    {
      id: "kids",
      title: "Kids",
      intro: "Each kid builds their own page from the kid-home template.",
      items: [
        { owner: "Kid", title: "Kid A", url: "https://kida.94me.fyi/", note: "Games, videos and fun facts.", emoji: "🦊", status: "soon", tags: ["Kids"] },
        { owner: "Kid", title: "Kid B", url: "https://kidb.94me.fyi/", note: "Coming soon.", emoji: "🚀", status: "soon", tags: ["Kids"] },
        { owner: "Kid", title: "Kid X", url: "https://kidx.94me.fyi/", note: "Coming soon.", emoji: "🐱", status: "soon", tags: ["Kids"] },
      ],
    },
    {
      id: "code",
      title: "Source code",
      intro: "Copy any of these to start your own.",
      items: [
        { title: "kid-home template", url: "https://github.com/samduan-94me/kid-home", note: "The starter site for kids.", tags: ["Kids"] },
        { title: "samduan", url: "https://github.com/samduan-94me/samduan", tags: ["Sam"] },
        { title: "home (this page)", url: "https://github.com/samduan-94me/home" },
      ],
    },
  ],
};
