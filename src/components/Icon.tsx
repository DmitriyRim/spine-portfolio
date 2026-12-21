const paths = {
  gallery:
    "M4 5h16a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM3 17l5-5 4 4 3-3 6 6",
  reel: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 21h10",
  feather: "M3 21 16 8M6 18C4 11 10 3 21 3c0 3-1 6-2 8l-5 1 3 1c-3 4-7 6-11 5Z",
  tree: "M12 21V11m0 5-4-4m4 2 4-4M8 17C1 17 1 9 6 8a6 6 0 0 1 12 0c5 1 5 9-2 9M8 21h8",
  compass: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 3v2m9 7h-2m-7 9v-2m-9-7h2",
  scroll:
    "M18 17V6a3 3 0 0 1 3-3H8a3 3 0 0 0-3 3v10M21 3q2 0 1 5h-4M2 16h12q0 5 3 5H5q-3 0-3-5Zm15 5q2 0 1-4M9 8h5M9 12h3",
  animation: "m3 7 6 5-6 5V7Zm8-3 10 8-10 8V4Z",
  graphics:
    "m9 14 9-11a2 2 0 0 1 3 3l-11 9M10 15c2 5-4 6-8 5 3-1 1-6 5-7q2 0 3 2Z",
  engines: "m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10",
  production: "M8 5h8v3H8ZM8 6H5v15h14V6h-3M8 12h8M8 16h5",
  ai: "M10 4q1 9 8 9-7 1-8 9-1-8-8-9 7 0 8-9ZM18 2v6m-3-3h6",
  team: "M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 20q0-6 8-6t8 6M18 5q5 3 0 6m1 3q3 1 3 5",
  workload:
    "M5 3h14M5 21h14M7 3c0 6 1 6 5 9-4 3-5 3-5 9m10 0c0-6-1-6-5-9 4-3 5-3 5-9M8 8h8",
  mentoring: "M12 21v-6C5 15 3 12 3 7q9 0 9 8Zm0-4v-6q0-8 9-8 0 9-9 9M7 21h10",
  pipeline: "M3 3h6v6H3zM15 15h6v6h-6zM9 6h6q3 0 3 3v6m-3-3 3 3 3-3",
  communication: "M16 13H9l-5 4v-4H2V4h14zM19 8h3v10h-3v3l-5-3H9v-2",
  coordination:
    "M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
  quality: "m12 2 8 3v6q0 7-8 11-8-4-8-11V5l8-3Zm-4 9 3 3 5-5",
  language:
    "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3q-8 9 0 18 8-9 0-18Z",
  leaf: "M4 20 14 10M6 18C2 7 14 7 20 3c1 11-4 18-14 15Z",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  diagonal: "M5 19 19 5M6 5h13v13",
  close: "M5 5l14 14M5 19 19 5",
};

export type IconName = keyof typeof paths;
const accents: Partial<Record<IconName, string>> = {
  gallery: "M15 6q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4",
  reel: "M10 7.5v9l7-4.5Z",
  compass: "M17 7l-3 7-7 3 3-7Z",
  feather: "M5 2q0 4 3 4-3 0-3 4 0-4-3-4 3 0 3-4",
  tree: "M12 5l2 3-2 2-2-2Z",
  scroll: "M14 10l3 2-3 2-3-2Z",
};

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size > 20 ? 1.45 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
      {accents[name] && <path d={accents[name]} fill="#e6bf80" stroke="none" />}
    </svg>
  );
}
