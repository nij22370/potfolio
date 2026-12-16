export const SOCIAL_LINKS = [
  { id: "github", label: "GitHub", url: "https://github.com/nij22370" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/sandesh-dhakal-432420365" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/sandesh_dhkal/" },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/Sandeshdhakla/" },
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]["id"];
