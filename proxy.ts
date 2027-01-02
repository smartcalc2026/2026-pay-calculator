import { next } from "@vercel/functions";

const BLOG_HOSTS = new Set(["blog.naver.com", "m.blog.naver.com"]);
const BLOG_ID = "mysun_33";
const PROTECTED_PATHS = new Set([
  "/salary-2027",
  "/salary-2027/",
  "/salary-2027/index.html",
]);

function isAllowedBlogReferrer(referrer: string | null): boolean {
  if (!referrer) return false;

  try {
    const url = new URL(referrer);
    if (url.protocol !== "https:" || !BLOG_HOSTS.has(url.hostname.toLowerCase())) {
      return false;
    }

    const blogPath = new RegExp(`^/${BLOG_ID}(?:/|$)`, "i");
    const profilePath = blogPath.test(url.pathname);
    const legacyPostPath =
      ["/postview.naver", "/postlist.naver"].includes(url.pathname.toLowerCase()) &&
      url.searchParams.get("blogId")?.toLowerCase() === BLOG_ID;

    return profilePath || legacyPostPath;
  } catch {
    return false;
  }
}

export default function proxy(request: Request) {
  const url = new URL(request.url);
  if (!PROTECTED_PATHS.has(url.pathname)) return next();

  if (isAllowedBlogReferrer(request.headers.get("referer"))) return next();

  return Response.redirect(new URL("/access-denied.html", url), 302);
}
