/* Routes that render their own header, <main> and footer (the new global chrome), so the root
   layout must not add the legacy Navbar, search, Footer, chat widget or its own <main>.
   "/" is the homepage (V3.1 since 9 Dec 2026; exact match only, so other pages keep the legacy
   chrome) and the V3 preview route, which exists in development only (it 404s in production). */
export const OWN_CHROME_PATHS = ["/", "/course-practice/hero-lab/home-v3", "/course-practice/hero-lab/home-v4", "/course-practice/hero-lab/home-afs", "/course-practice/hero-lab/home-saas", "/course-practice/hero-lab/home-afs-exact"];

export function hasOwnChrome(pathname: string) {
  // Keep the application and its contact sheet free of site navigation, chat and the mobile dock.
  if (pathname === "/apply" || pathname === "/contact" || pathname === "/contact/details") return true;
  return OWN_CHROME_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
