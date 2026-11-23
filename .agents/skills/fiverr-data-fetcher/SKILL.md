---
name: fiverr-data-fetcher
description: >-
  Comprehensive guide and operational runbook for fetching public Fiverr market data
  in this project. Use this skill whenever you need to crawl Fiverr niches, fetch gig
  details, inspect search rankings, understand Jina Reader proxy mechanics, parse
  Fiverr markdown pages, configure crawler concurrency and caching, or debug data fetch pipelines
  across TypeScript, Python FastAPI, and MCP server implementations.
---

# Fiverr Data Fetcher Skill

This skill documents and standardizes the complete data fetching architecture, execution flows, parsing engines, configuration parameters, and runbooks used across the **GigCraft** project.

The system gathers market intelligence from public Fiverr search results and gig detail pages without requiring user accounts, authentication tokens, or CAPTCHA bypasses.

---

## 1. Core Principles & Architecture Overview

The data ingestion pipeline adheres to four key engineering principles:

1. **Public-Only & Ethical Gathering**: Only publicly visible pages are queried. Private seller analytics, customer messages, internal APIs, and authenticated sessions are never accessed.
2. **Jina Reader Proxy (`r.jina.ai`)**: Instead of hitting Fiverr directly (which often blocks cloud IPs and renders client-side React bundles), requests are routed through Jina Reader proxy (`https://r.jina.ai/<target_url>`). Jina converts dynamic HTML into clean, structured Markdown, stripping out tracking scripts and layout bloat while bypassing anti-bot challenges.
3. **Two-Stage Pipeline**:
   - **Stage 1 (Search Discovery)**: Scans paginated search results to capture overall market volume, keyword competition, sponsored vs. organic ranks, seller badges, and price cards.
   - **Stage 2 (Gig Detail Extraction)**: Concurrently fetches full gig pages for discovered URLs to parse 3-tier pricing tables, FAQ accordions, buyer reviews with star breakdowns, seller metrics, and media.
4. **Honest Provenance & Deterministic Fallback**: If live network requests fail or are blocked, the crawler falls back to an explicitly labeled illustrative synthetic dataset (`generateSampleGigs()`). It never silently manufactures or fakes data. When fallback data is used, `discovery_source` is set to notify downstream consumers and the UI.
5. **Persistent SQLite Caching**: All fetched markdown payloads are cached in SQLite (`data/gigcraft.db` -> `reader_cache` table) with a 6-hour TTL (`CRAWL_CACHE_TTL_SECONDS`). Identical niches crawled within the TTL window hit local SQLite storage without consuming external rate limits.

```
                  ┌────────────────────────────────────────────────────────┐
                  │                 Fiverr Data Fetcher                    │
                  └────────────────────────────────────────────────────────┘
                                      │
          ┌───────────────────────────┼───────────────────────────┐
          ▼                           ▼                           ▼
  TypeScript Engine           Python Engine                 MCP Server
(src/fiverr_fetcher.ts)   (fiverr_fetcher.py)          (fiverr-mcp/mcp_server.py)
(src/crawler.ts)          (job_manager.py)             3 Tools: search, detail, crawl
(Express REST API)        (FastAPI REST API)
          │                           │                           │
          └───────────────────────────┼───────────────────────────┘
                                      │
                                      ▼
                        ┌──────────────────────────┐
                        │ SQLite Cache & Storage   │
                        │   - reader_cache table   │
                        │   - jobs & results       │
                        │   - rank_snapshots       │
                        └──────────────────────────┘
                                      │
                                      ▼
                         ┌─────────────────────────┐
                         │ Jina Reader Proxy       │
                         │    https://r.jina.ai/   │
                         │ (text/markdown stream)  │
                         └─────────────────────────┘
                                      │
                                      ▼
                         ┌─────────────────────────┐
                         │ Fiverr Public Pages     │
                         │  - /search/gigs?query=  │
                         │  - /:username/:gig-slug │
                         └─────────────────────────┘
```

---

## 2. Complete Step-by-Step Fetch Process

### Phase 1: URL Normalization & Validation

Before any URL is fetched or stored, it passes through `normalizeGigUrl()` to eliminate tracking junk, DuckDuckGo redirection wrappers, and non-gig Fiverr URLs:

- **Target Pattern**: `https://www.fiverr.com/{seller_username}/{gig_slug}`
- **Exclusion List**: Any path starting with `about_us`, `agencies`, `business`, `categories`, `community`, `content`, `events`, `gigs`, `login`, `logout`, `pe`, `pro`, `resources`, `search`, `start_selling`, `support`, `users`.
- **Sub-page Filtering**: Reject URLs ending in `/portfolio`, `/reviews`, `/about`.
- **Query Stripping**: Query parameters (`?context_referrer=...`, `pos=...`, `source=...`) are sanitized.

### Phase 2: Stage 1 — Search Discovery (`discoverSearch` / `discover_search`)

1. **Target Construction**:
   ```text
   https://www.fiverr.com/search/gigs?query={encoded_niche}&source=top-bar&search_in=everywhere&page={page_number}
   ```
2. **Proxy URL**:
   ```text
   https://r.jina.ai/https://www.fiverr.com/search/gigs?query={encoded_niche}&source=top-bar&search_in=everywhere&page={page_number}
   ```
3. **HTTP Request Headers**:
   - `Accept: text/markdown`
   - `User-Agent: Mozilla/5.0 (compatible; GigCraft/1.0)`
   - `X-Return-Format: markdown`
   - `Authorization: Bearer <JINA_API_KEY>` (if configured; increases rate limit from ~20 RPM to ~500 RPM)
4. **Pagination Logic**:
   - Loops from `page = 1` up to `MAX_SEARCH_PAGES` (default 5, max 30).
   - Enforces `SEARCH_PAGE_DELAY_SECONDS` (default 0.75s) between pagination requests.
   - Stops early if:
     - The requested gig `limit` is reached.
     - Two consecutive pages return zero new gig URLs (`pagesWithoutNew >= 2`).
5. **Markdown Parsing (`parseSearchPage`)**:
   - **Total Results**: Extracted from `\b([\d,]+)\s+results?\b` (e.g. `1,245 results`).
   - **Card Boundaries**: Scanned between `\n[![` image prefixes and next gig links.
   - **Rank Positioning**:
     - `global_position`: Total monotonic index across the entire crawl.
     - `is_sponsored`: Detected by `^\s*(?:ad|promoted)\s*$` within the card block.
     - `organic_position`: 1-based index incremented only for non-sponsored cards.
     - `sponsored_position`: 1-based index incremented only for sponsored cards.
   - **Card Metadata**:
     - `card_title`: Matches `[I will ...](...)` or image alt text `Image \d+: ([^\]]+)`.
     - `card_seller_name` & `card_seller_username`: Extracted from profile markdown links.
     - `card_seller_level`: Extracted via `BADGE_PATTERN` (`Vetted Pro`, `Top Rated`, `Level 1`, `Level 2`, `Fiverr's Choice`, `Pro`).
     - `card_rating` & `card_review_count`: Regex `\*\*([1-5](?:\.\d)?)\*\*\s*\(([\d,]+)`.
     - `card_price`: Regex `(?:from|starting at)\s*\$\s*([\d,.]+)`.
     - `seller_online`: Extracted from URL query `seller_online=true` or text `online`.
     - `thumbnail_url`: Cloudinary link matching `t_gig_cards` or `/gigs/`.

### Phase 3: Stage 2 — Gig Detail Fetching (`fetchGig` / `_fetch_gig`)

1. **Target Construction**:
   ```text
   https://r.jina.ai/https://www.fiverr.com/{username}/{gig_slug}
   ```
2. **Worker Pool & Throttling**:
   - Concurrency pool constrained to `MAX_CONCURRENCY` (default 2, clamp 1–5).
   - Polite delay `REQUEST_DELAY_SECONDS` (default 2.0s) between successive requests per worker.
   - Retry policy: Retries up to `RETRY_COUNT` (default 3) with exponential backoff on statuses 429, 500, 502, 503, 504.
3. **Markdown Parsing (`parseGigMarkdown`)**:
   - **Title**: Heading `# I will...` or `Title: I will...` metadata block.
   - **Seller Profile**:
     - `seller_name`: Extracted from `Get to know {name}`.
     - `seller_country`: Extracted from `From {country}` in the seller block.
     - `member_since`: Extracted from `Member since {month year}`.
     - `average_response_time`: Extracted from `Avg. response time {duration}`.
     - `last_delivery`: Extracted from `Last delivery {duration}`.
   - **Packages Table (`parsePackagesFromMarkdown`)**:
     - Strategy 1 (Comparison Table): Parses markdown table under `## Compare packages`. Maps column headers to `Basic`, `Standard`, `Premium`. Extracts rows for price (`Total`), delivery time, revisions, and feature checkmarks.
     - Strategy 2 (Single Tier fallback): Parses selected package banner `### **(Basic|Standard|Premium)**` with price `$XX`, bullet features, delivery, and revisions.
   - **Frequently Asked Questions (`parseFaqsFromMarkdown`)**:
     - Strategy 1: Section `## Frequently Asked Questions` -> `### {question}` followed by answer paragraphs.
     - Strategy 2: `**{question}**` bold line followed by answer.
     - Strategy 3: Alternating question/answer paragraphs ending in `?`.
   - **Reviews & Ratings (`parseReviewsFromMarkdown`)**:
     - Summary metrics: overall rating, total reviews count, star breakdown (1 to 5 stars), count of reviews with work files.
     - Individual reviews: extracts buyer username, country flag (`flags/{country}.png`), relative post date (e.g. `2 weeks ago`), rating score, review comment text, seller responses, and delivered work sample URLs.
   - **Related Tags**: Lines under `## Related tags` cleaned into string array.
   - **Media & Gallery**: All Cloudinary assets cataloged; calculates `gallery_count` and detects video presence (`has_video`).
   - **Metadata Fallback Injection**: If detail fields are missing due to Fiverr dynamic rendering, search-card metadata from Stage 1 is merged in.

### Phase 4: Storage, Caching, and Analysis

1. **Job Record**: Updated with counts (`discovered_count`, `processed_count`, `success_count`, `failed_count`, `progress_percent`).
2. **Gig Results**: Saved to SQLite table `gig_results`.
3. **Rank Snapshot**: Persisted in `rank_snapshots` table for historical rank-movement analysis.
4. **Market Analysis**: Automatically executed via `MarketAnalyzer.analyze(niche, gigs, totalAvailable, previousSnapshot)`.
5. **Export Files**: Automatically written to `data/exports/` as both sanitized `.csv` and `.json`.

---

## 3. How to Use Data Fetching in Code

### In TypeScript / Node.js

```typescript
import { readerFetcher } from "./src/fiverr_fetcher.js";
import { crawlerManager } from "./src/crawler.js";

// Option A: Direct Fetcher Call (Raw Results)
const outcome = await readerFetcher.crawl("looker studio dashboard", 10, {
  onProgress: (p) => {
    console.log(`Progress: ${p.progress_percent}% | Discovered: ${p.discovered_count} | Processed: ${p.processed_count}`);
  },
  isCancelled: () => false,
});
console.log(`Fetched ${outcome.results.length} gigs. Available in market: ${outcome.availableResults}`);

// Option B: Asynchronous Background Job (Persisted in SQLite)
const job = crawlerManager.startJob("power bi dashboard", 15);
console.log(`Started crawl job: ${job.id}`);

// Poll for job completion
const status = crawlerManager.getJob(job.id);
```

### In Python

```python
import asyncio
from fiverr_fetcher import FiverrNicheFetcher

async def main():
    fetcher = FiverrNicheFetcher()
    results = await fetcher.crawl(
        niche="python web scraping",
        limit=10,
        on_progress=lambda p: print(f"Progress: {p.get('progress_percent')}%"),
    )
    print(f"Discovered {results['discovered_count']} gigs, fetched {results['processed_count']}.")

asyncio.run(main())
```

### Via Model Context Protocol (MCP)

When using Claude Desktop, Cursor, or an MCP client connected to `fiverr-mcp`:

1. **Search only**:
   ```json
   {
     "name": "search_fiverr_gigs",
     "arguments": {
       "niche": "shopify speed optimization",
       "limit": 20,
       "max_search_pages": 3
     }
   }
   ```
2. **Fetch single gig**:
   ```json
   {
     "name": "fetch_gig_details",
     "arguments": {
       "url": "https://www.fiverr.com/someuser/optimize-shopify-speed"
     }
   }
   ```
3. **Complete crawl pipeline**:
   ```json
   {
     "name": "crawl_fiverr_niche",
     "arguments": {
       "niche": "shopify speed optimization",
       "limit": 10,
       "max_concurrency": 2,
       "delay_seconds": 2.0
     }
   }
   ```

### Via HTTP REST Endpoints

| Method | Endpoint | Description | Payload |
|---|---|---|---|
| `POST` | `/api/jobs` | Start background crawl job | `{"niche": "seo audit", "limit": 15}` |
| `GET` | `/api/jobs/:id` | Check job progress and status | None |
| `GET` | `/api/jobs/:id/results` | Retrieve paginated fetched gigs | Query params: `?offset=0&limit=20` |
| `POST` | `/api/simple-workflows` | Start one-click research + AI draft | `{"niche": "seo audit", "quality": "recommended"}` |
| `GET` | `/download/:filename` | Download sanitized CSV/JSON export | Whitelisted filename in `data/exports` |

---

## 4. Configuration & Environment Variables

All settings can be customized via `.env` in the project root:

| Environment Variable | Default | Valid Range | Purpose |
|---|---|---|---|
| `JINA_API_KEY` | *(empty)* | string | Free key raises Jina Reader limit from ~20 RPM to ~500 RPM + 10M free tokens. |
| `MAX_CONCURRENCY` | `2` | `1` - `5` | Number of simultaneous detail page fetch workers. |
| `REQUEST_DELAY_SECONDS` | `2.0` | `0.0` - `30.0` | Polite sleep between detail fetches per worker. |
| `MAX_SEARCH_PAGES` | `5` | `1` - `30` | Maximum search pagination depth for discovery. |
| `SEARCH_PAGE_DELAY_SECONDS` | `0.75` | `0.0` - `10.0` | Sleep duration between search result page requests. |
| `RETRY_COUNT` | `3` | `0` - `5` | Retry attempts on transient HTTP/CDN errors. |
| `RETRY_BASE_DELAY_SECONDS` | `1.0` | `0.1` - `30.0` | Base exponential backoff multiplier for retries. |
| `READER_TIMEOUT_SECONDS` | `60` | `15` - `180` | Abort signal timeout for Jina Reader requests. |
| `CRAWL_CACHE_TTL_SECONDS` | `21600` (6h) | `>= 60` | Duration to reuse cached markdown in SQLite before re-fetching. |
| `ALLOW_READER_FALLBACK` | `true` | `boolean` | Allows Jina Reader proxy usage. If false, disables reader mode. |

---

## 5. Verification, Testing & Debugging Runbook

### 1. Test Suite Verification
Run the complete automated test suite to ensure the parser, URL normalizer, and crawler components are sound:
```powershell
npm test
```
The test suite validates:
- URL normalization against non-gig links and redirect exploits.
- Regex search page card parsing (ratings, sponsored tags, prices, online indicator).
- Markdown package table parsing across Basic/Standard/Premium tiers.
- FAQs and buyer reviews parsing.
- SQLite persistence and cache expiration.

### 2. Standalone CLI Fetch Test
Use the helper script included with this skill to run a live or offline fetch test:
```powershell
npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts search --niche "looker studio" --limit 5
```
Or test a single gig URL:
```powershell
npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts detail --url "https://www.fiverr.com/example/create-dashboard"
```

### 3. Fetcher Code Synchronization Check
`fiverr-niche-fetcher/fiverr_fetcher.py` and `fiverr-mcp/fiverr_fetcher.py` must stay strictly synchronized. If edits are made to the Python fetcher, run:
```powershell
python scripts/sync_fiverr_fetcher.py
```

### 4. Common Failure Modes & Diagnostics
- **Reader Returns 429 Too Many Requests**: You have hit the keyless rate limit (~20 RPM). Set `JINA_API_KEY` in `.env` (obtain free key at https://jina.ai/).
- **Live Crawl Unavailable Warning**: If Jina or Fiverr blocks requests, the crawler automatically switches to the simulated sample fallback. Check `discovery_source` in the job record.
- **Empty or Truncated Markdown**: If Jina Reader returns `< 200` characters, the request is flagged as unusable and retried up to `RETRY_COUNT`.
- **SSL Unexpected EOF**: Handled automatically via custom SSL context ignoring unexpected EOF on CDNs that drop sockets ungracefully.

---

## 6. Detailed Reference Documentation

For deeper architectural breakdowns, regex definitions, and data schemas, consult the reference files:
- [Architecture & Network Flow](./references/architecture.md)
- [Data Models & TypeScript/Python Schemas](./references/data_models.md)
- [Parsing Regex & Markdown Extraction Rules](./references/parsing_rules.md)
- [CLI Fetch Helper Script](./scripts/fetch_cli.ts)
- [Sample Crawl Output JSON](./examples/sample_crawl.json)
