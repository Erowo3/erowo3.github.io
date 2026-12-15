const CONFIG = {
  // === PROFILE ===
  siteTitle: "Arrow // Night City",
  name: "Arrow",
  handle: "@arrow",
  avatar: "assets/avatar.jpg", // Profile picture inside assets folder

  // === CLICK TO VIEW SCREEN ===
  entry: {
    quote: "Never fade away.",
    author: "JOHNNY SILVERHAND",
    buttonText: "[ CLICK TO VIEW ]"
  },

  // === STARTING MODE ("edgerunners" or "cyberpunk2077") ===
  defaultMode: "edgerunners",

  // === MODES (Switching changes theme color, quote, background & track) ===
  modes: {
    edgerunners: {
      label: "EDGERUNNERS",
      accent: "#fcee0a",
      accentGlow: "rgba(252, 238, 10, 0.35)",
      statusLabel: "CURRENT MOOD // 2076",
      quote: "I'll take you to the moon. That's a promise.",
      background: "assets/edgerunners.jpg", // Supports .jpg, .png, .webp, .gif, .mp4
      music: "assets/edgerunners.mp3",
      trackTitle: "I Really Want to Stay at Your House",
      trackArtist: "Rosa Walton & Hallie Coggins"
    },
    cyberpunk2077: {
      label: "2077",
      accent: "#ff2a4b",
      accentGlow: "rgba(255, 42, 75, 0.35)",
      statusLabel: "CURRENT MOOD // 2077",
      quote: "Wake the fuck up, Samurai. We have a city to burn.",
      background: "assets/2077.jpg", // Supports .jpg, .png, .webp, .gif, .mp4
      music: "assets/2077.mp3",
      trackTitle: "Never Fade Away",
      trackArtist: "SAMURAI"
    }
  },

  // === SOCIAL LINKS (Leave url "" to hide an icon) ===
  socials: [
    { name: "GitHub", icon: "github", url: "https://github.com/erowo3" },
    { name: "Instagram", icon: "instagram", url: "https://instagram.com/" },
    { name: "YouTube", icon: "youtube", url: "https://youtube.com/" },
    { name: "Discord", icon: "discord", url: "https://discord.com/" }
  ],

  // === PROJECTS ===
  projects: [
    {
      title: "Project 01",
      tag: "OPEN →",
      url: "https://github.com/erowo3"
    },
    {
      title: "Project 02",
      tag: "OPEN →",
      url: "https://github.com/erowo3"
    }
  ],

  // === VISITOR COUNTER ===
  counterNamespace: "erowo3-github-io",
  counterKey: "visits"
};
