export const siteNavigation = [
  { href: "/", label: "Home", shortLabel: "Home", className: "" },
  { href: "/projects", label: "Projects", shortLabel: "Projects", className: "" },
  { href: "/talent", label: "Talent", shortLabel: "Talent", className: "" },
  { href: "/partners", label: "Industry partners", shortLabel: "Partners", className: "" },
  { href: "/ecosystem", label: "Ecosystem", shortLabel: "Ecosystem", className: "" },
  { href: "/staff", label: "Staff", shortLabel: "Staff", className: "nav-staff" },
  { href: "/studio", label: "Student studio", shortLabel: "Studio", className: "nav-studio" },
] as const;

export function navigationSection(pathname: string) {
  if (pathname === "/my-projects" || pathname === "/preview") return "/studio";
  if (pathname.startsWith("/students/")) return "/talent";
  return "/" + (pathname.split("/").filter(Boolean)[0] ?? "");
}
