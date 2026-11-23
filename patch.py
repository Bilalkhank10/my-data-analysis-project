import re

with open('server.ts', 'r', encoding='utf-8') as f:
    code = f.read()

import_statement = 'import { createProxyMiddleware } from "http-proxy-middleware";\n'
code = code.replace('import { SIMPLE_HTML, INDEX_HTML, LOGIN_HTML } from "./src/views.js";', 
                    'import { SIMPLE_HTML, INDEX_HTML, LOGIN_HTML } from "./src/views.js";\n' + import_statement)

proxy_block = """
// ============================================================================
// PROXY TO PYTHON BACKEND
// All real AI logic, crawling, and analysis has been safely moved to the 
// unbreakable Python backend. The TS server acts solely as a UI frontend.
// ============================================================================
app.use(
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
);
"""

start_str = 'app.post("/api/simple-workflows", (req, res) => {'
end_str = '// Catch-all route to redirect'

start_idx = code.find(start_str)
end_idx = code.find(end_str)

if start_idx != -1 and end_idx != -1:
    new_code = code[:start_idx] + proxy_block + code[end_idx:]
    with open('server.ts', 'w', encoding='utf-8') as f:
        f.write(new_code)
    print("Patched server.ts")
else:
    print("Could not find start or end strings")
    print(f"start_idx: {start_idx}, end_idx: {end_idx}")
