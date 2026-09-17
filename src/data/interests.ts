export type Interest = {
  label: string;
  icon: "book-open" | "music" | "sparkles" | "cpu" | "gamepad" | "globe";
};

export const interests: Interest[] = [
  { label: "AI Research Papers", icon: "book-open" },
  { label: "Open Source", icon: "globe" },
  { label: "Building Side Projects", icon: "cpu" },
  { label: "Music", icon: "music" },
  { label: "Gaming", icon: "gamepad" },
  { label: "Learning New Tech", icon: "sparkles" },
];
