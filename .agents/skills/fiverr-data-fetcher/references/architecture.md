# Architecture & Network Flow

This document details the architectural topology, network request flow, rate management, and caching strategies employed by the Fiverr Data Fetching engine.

---

## 1. Network Flow Diagram

```text
+-----------------------+
| Agent / API Client    |
+-----------+-----------+
            |
            | 1. Initiates search / detail fetch
            v
+-----------------------+      Cache Hit       +-------------------------+
| Reader Fetcher Engine | -------------------> | SQLite `reader_cache`   |
| (TS / Python / MCP)   |                      | (Returns cached MD)     |
+-----------+-----------+                      +-------------------------+
            |
            | Cache Miss / Expired (> TTL)
            v
+------------------------------------------------------------------------+
| URL Normalization & Protocol Standardization                          |
| - Target: https://www.fiverr.com/search/gigs?...                       |
| - Prepends: https://r.jina.ai/                                         |
+-----------------------------------+------------------------------------+
                                    |
                                    | 2. HTTPS GET with Accept: text/markdown
                                    |    + Bearer JINA_API_KEY (optional)
                                    v
                  +-----------------------------------+
                  | Jina Reader Proxy (r.jina.ai)     |
                  +-----------------+-----------------+
                                    |
                                    | 3. Fetches public Fiverr page
                                    |    Executes JS & converts to MD
                                    v
                  +-----------------------------------+
                  | Fiverr Public Web Nodes           |
                  | Cloudflare / CDN                  |
                  +-----------------+-----------------+
                                    |
                                    | 4. Returns HTML
                                    v
                  +-----------------------------------+
                  | Jina Reader transforms to Clean MD|
                  +-----------------+-----------------+
                                    |
                                    | 5. Streamed back to GigCraft Fetcher
                                    v
+-----------------------------------+------------------------------------+
| Markdown Parser & RegEx Extractor                                      |
| - Parse search cards, rank metadata, packages, FAQs, and reviews       |
+-----------------------------------+------------------------------------+
                                    |
                                    | 6. Persist to cache & database
                                    v
+------------------------------------------------------------------------+
| Local SQLite Persistence (`data/gigcraft.db`)                         |
| - Inserts raw markdown into `reader_cache` with timestamp              |
| - Inserts structured gigs into `gig_results`                           |
| - Inserts rank snapshot into `rank_snapshots`                          |
+------------------------------------------------------------------------+
```

---

## 2. Jina Reader Integration Mechanics

### Why Jina Reader?
1. **Cloudflare & Anti-Bot Bypass**: Datacenter IP ranges (AWS, DigitalOcean, GCP, Hetzner) are often challenged by Cloudflare or Akamai when requesting Fiverr directly. Jina Reader operates an edge fleet with browser-rendering capabilities that returns clean content without solving or bypassing CAPTCHAs invasively.
2. **HTML to Markdown Distillation**: A typical Fiverr search or gig HTML payload exceeds 1.5MB to 4MB of nested DOM nodes, React state blobs, SVG icons, and telemetry trackers. Jina distills this down to 10KB - 80KB of semantic Markdown.
3. **No Account Required**: The service is completely open for public web addresses.

### Request Headers
```http
GET https://r.jina.ai/https://www.fiverr.com/search/gigs?query=looker+studio HTTP/1.1
Host: r.jina.ai
Accept: text/markdown
User-Agent: Mozilla/5.0 (compatible; GigCraft/1.0)
X-Return-Format: markdown
Authorization: Bearer <JINA_API_KEY>
```

---

## 3. Persistent Caching Lifecycle

The reader cache is governed by SQLite (`data/gigcraft.db`):

```sql
CREATE TABLE IF NOT EXISTS reader_cache (
  url TEXT PRIMARY KEY,
  markdown TEXT NOT NULL,
  fetched_at TEXT NOT NULL
);
```

### Cache Retrieval Logic
- `get(url, ttlMs)`: Compares `Date.now() - Date.parse(fetched_at)` against `ttlMs` (default `CRAWL_CACHE_TTL_SECONDS = 21600` / 6 hours).
- If the cache entry exists and is fresh, it is returned immediately with **zero network latency and zero external token usage**.
- If stale or absent, the network fetch runs and updates SQLite upon completion.

---

## 4. Retries & Resilience

```typescript
const attempts = this.settings.retryCount + 1; // default: 4 attempts
for (let attempt = 0; attempt < attempts; attempt++) {
  try {
    const res = await fetch(url, { ... });
    if ([429, 500, 502, 503, 504].includes(res.status)) {
      throw new Error(`Retryable status ${res.status}`);
    }
    const text = await res.text();
    if (text.trim().length < 200) {
      throw new Error("Reader returned an empty or unusable response.");
    }
    return text;
  } catch (err) {
    // Exponential backoff: base * 2^attempt, capped at 30s
    const wait = Math.min(this.settings.retryBaseDelaySeconds * Math.pow(2, attempt), 30);
    await sleep(wait);
  }
}
```

---

## 5. Provenance & Sample Fallback

When live internet is unreachable or Fiverr/Jina blocks the requests completely:
1. `generateSampleGigs(niche, limit)` synthesizes realistic, deterministic listings.
2. The crawl job record is stamped with:
   - `discovery_source: "Illustrative sample (live Fiverr fetch unavailable — showing demo data)"`
   - `warnings: ["Live Fiverr data was unavailable..."]`
3. Downstream AI prompts and UI components inspect `discovery_source` to display warnings to the human operator, ensuring data integrity is never compromised.
