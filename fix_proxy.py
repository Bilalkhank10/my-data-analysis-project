import re

with open('server.ts', 'r', encoding='utf-8') as f:
    code = f.read()

old_proxy = """app.use(
  ["/api/simple-workflows", "/api/jobs", "/api/fetch", "/api/ai-runs", "/api/generation-runs", "/download"],
  (req, res, next) => {
    // Check authentication
    if (req.path.endsWith("/export.md") || req.path.includes("/download/")) {
       if (!isAuthenticated(req)) {
         res.redirect(`/login?redirect=${encodeURIComponent(req.originalUrl)}`);
         return;
       }
    } else {
       if (!isAuthenticated(req)) {
         res.status(401).json({ detail: "Authentication required", authenticated: false });
         return;
       }
    }
    next();
  },
  createProxyMiddleware({
    target: "http://127.0.0.1:8000",
    changeOrigin: true,
    ws: true,
  })
);"""

new_proxy = """const proxyPaths = ["/api/simple-workflows", "/api/jobs", "/api/fetch", "/api/ai-runs", "/api/generation-runs", "/download"];
app.use(
  (req, res, next) => {
    if (proxyPaths.some(p => req.path.startsWith(p))) {
      // Check authentication
      if (req.path.endsWith("/export.md") || req.path.includes("/download/")) {
         if (!isAuthenticated(req)) {
           res.redirect(`/login?redirect=${encodeURIComponent(req.originalUrl)}`);
           return;
         }
      } else {
         if (!isAuthenticated(req)) {
           res.status(401).json({ detail: "Authentication required", authenticated: false });
           return;
         }
      }
    }
    next();
  },
  createProxyMiddleware({
    target: "http://127.0.0.1:8000",
    changeOrigin: true,
    ws: true,
    pathFilter: proxyPaths
  })
);"""

if old_proxy in code:
    code = code.replace(old_proxy, new_proxy)
    with open('server.ts', 'w', encoding='utf-8') as f:
        f.write(code)
    print("Fixed proxy")
else:
    print("Could not find old_proxy block")
