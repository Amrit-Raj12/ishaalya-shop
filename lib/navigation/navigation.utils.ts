
export type NavigationMatch = "exact" | "prefix";

export function normalizePathname(
  pathname: string,
): string {
  const path = pathname.split(/[?#]/)[0];

  return path.replace(/\/+$/, "") || "/";
}

export function isActiveRoute(
  pathname: string,
  href: string,
  match: NavigationMatch = "prefix",
): boolean {
  if (
    !href.startsWith("/") ||
    href.startsWith("//") ||
    href.includes("#")
  ) {
    return false;
  }

  const currentPath = normalizePathname(pathname);
  const targetPath = normalizePathname(href);

  // Home should only match the root route.
  if (targetPath === "/") {
    return currentPath === "/";
  }

  if (match === "exact") {
    return currentPath === targetPath;
  }

  return (
    currentPath === targetPath ||
    currentPath.startsWith(`${targetPath}/`)
  );
}
