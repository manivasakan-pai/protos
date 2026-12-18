// Serves the app's editor resources (assets/resources, assets/projectresources) from the company CDN, like the local dev
// server's proxy. Everything else passes through.
const RESOURCES = ["https://devcdn.presentations.ai/docs/htmlAssets/assets/resources/", "https://cdn.presentations.ai/docs/htmlAssets/assets/resources/"];
const PROJECT_RESOURCES = ["https://devcdn.presentations.ai/docs/htmlAssets/assets/projectresources/", "https://cdn.presentations.ai/docs/htmlAssets/assets/projectresources/"];
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
// The site's folder (e.g. /protos/app-review/): root paths the app asks for ("/assets/…", "/brand/…") are served from it.
const BASE = new URL(self.registration.scope).pathname;
self.addEventListener("fetch", (event) => {
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;
    if (BASE !== "/" && !url.pathname.startsWith(BASE) && /^\/(assets|brand|lib|libv2)\//.test(url.pathname) && !/\/assets\/(resources|projectresources)\//.test(url.pathname)) {
        event.respondWith(fetch(BASE + url.pathname.slice(1) + url.search));
        return;
    }
    const match = url.pathname.match(/\/assets\/(resources|projectresources)\/(.*)$/);
    if (!match) return;
    const rest = match[2] + url.search;
    const bases = match[1] === "resources" ? RESOURCES : PROJECT_RESOURCES;
    event.respondWith(
        (async () => {
            for (const base of bases) {
                try {
                    const response = await fetch(base + rest, { mode: "cors", credentials: "omit" });
                    if (response.ok) return response;
                } catch (e) {
                    /* try the next CDN */
                }
            }
            return new Response("", { status: 404 });
        })(),
    );
});
