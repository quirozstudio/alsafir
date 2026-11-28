export const siteBase = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

export const sitePath = (path: string) => {
  if (!path.startsWith("/")) return path;
  return `${siteBase}${path}` || "/";
};
