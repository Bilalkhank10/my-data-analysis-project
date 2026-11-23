# Parsing Rules & RegEx Reference

This reference documents the parsing logic and regular expressions applied to the Markdown returned by the Jina Reader proxy.

---

## 1. URL Normalization Rules (`normalizeGigUrl`)

### Master Gig URL RegEx
```regex
https?:\/\/(?:www\.)?fiverr\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_-]+(?:\?[^)\s\]]*)?
```

### URL Cleaning Steps
1. **Unescape HTML entities**: e.g., `&amp;` -> `&`.
2. **Unwrap Redirect Proxies**:
   - DuckDuckGo: Extracts parameter `uddg` and decodes target.
3. **Domain Verification**: Host must be strictly `fiverr.com` or `www.fiverr.com`.
4. **Path Decomposition**: Path must split into exactly two parts: `/{first}/{second}`.
   - `first` is the username: must match `^[A-Za-z0-9_.-]+$`.
   - `second` is the gig slug: must match `^[A-Za-z0-9_-]+$`.
5. **Reserved Words Exclusion**:
   - `first` must not be in:
     `{"about_us", "agencies", "business", "categories", "community", "content", "events", "gigs", "login", "logout", "pe", "pro", "resources", "search", "start_selling", "support", "users"}`
   - `second` must not be: `portfolio`, `reviews`, or `about`.
6. **Canonical Output**: `https://www.fiverr.com/{first}/{second}` (query string removed).

---

## 2. Search Page Parsing Rules (`parseSearchPage`)

### Available Results Total
```regex
\b([\d,]+)\s+results?\b
```
Extracts the total search count reported by Fiverr (e.g. `567 results` -> `567`).

### Card Boundary Segmentation
The parser scans backwards from each gig link to locate the nearest card boundary:
- Marker: `\n[![` within a 2500 character lookback window.
- Fallback: Lookback 800 characters if no markdown image marker is found.
- The card segment spans from `cardStart` to the beginning of the next card.

### Card Fields Extraction
- **Rating & Reviews**:
  ```regex
  \*\*([1-5](?:\.\d)?)\*\*\s*\(([\d,]+)
  ```
  Group 1: Rating (e.g. `5.0`). Group 2: Review count (e.g. `120`).
- **Starting Price**:
  ```regex
  (?:from|starting at)\s*\$\s*([\d,.]+)
  ```
- **Badges**:
  ```regex
  \b(Vetted Pro|Top Rated|Level\s*[12]|Fiverr's Choice|Pro)\b
  ```
- **Sponsored Flag**:
  ```regex
  ^\s*(?:ad|promoted)\s*$
  ```
  Evaluated with multiline flag `m` against the card segment.
- **Seller Online**:
  Checks for `seller_online=true` in gig query parameters or line matching `^\s*online\s*$`.
- **Thumbnail URL**:
  Matches Cloudinary assets `https?:\/\/(?:fiverr-res|fiverr-dev-res)\.cloudinary\.com\/[^\s\])>"']+`, prioritizing strings with `t_gig_cards` or `/gigs/`.

---

## 3. Gig Detail Page Parsing Rules (`parseGigMarkdown`)

### Heading & Title
1. `#\s+(.+?)$`: Top-level H1 markdown heading (typically `# I will ...`).
2. Fallback: `Title:\s*(.+?)$` metadata line.
3. Clean suffix: Strips trailing `\s+by\s+[^|]+\|\s*Fiverr\s*$`.

### Seller Profile Section
- **Block Boundary**: Located between `["Get to know", "About the seller"]` and `["About this gig", "Compare packages", "Reviews"]`.
- **Seller Name**:
  ```regex
  Get to know\s+([^\n\r]+)
  ```
- **Seller Country**:
  ```regex
  (?:^|\n)From\s*(?:\n\s*)?([^\n\r$€£0-9]+)
  ```
  Sanitized to reject strings containing pricing symbols, length > 50, or booking keywords.
- **Member Since**:
  ```regex
  Member since\s*(?:\n\s*)?([^\n\r]+)
  ```
- **Response Time**:
  ```regex
  Avg\.? response time\s*:?\s*(?:\n\s*)?([^\n\r]+)
  ```
- **Last Delivery**:
  ```regex
  Last delivery\s*(?:\n\s*)?([^\n\r]+)
  ```

### Packages Table Parsing (`parsePackagesFromMarkdown`)
Located under `## Compare packages` heading:
1. Filters lines starting with `|`.
2. Row 0 provides package headers (`Basic`, `Standard`, `Premium`) and column prices.
3. Feature rows mapped by column:
   - Row label contains `delivery` -> `delivery_time`.
   - Row label contains `revision` -> `revisions`.
   - Row label is `total` -> `price`.
   - Other rows mapped to boolean or string feature toggles in `pkg.features`.

### FAQs Parsing (`parseFaqsFromMarkdown`)
Located under `## Frequently Asked Questions`:
- **Strategy 1**: Matches `###\s+(.+?)$` question headings with answer text up to next heading.
- **Strategy 2**: Matches `\*\*(.+?)\*\*\s*$` bold questions followed by paragraph answers.
- **Strategy 3**: Iterates alternating paragraphs where first is `<= 200` chars and ends with `?`.

### Reviews Section Parsing (`parseReviewsFromMarkdown`)
Located under `## [\d,]+ reviews for this gig`:
- **Summary**:
  - Total: `##\s+([\d,]+)\s+reviews?`
  - Rating: `\n\*\*([1-5](?:\.\d)?)\*\*\s*\n`
  - Star breakdown: `([1-5])\s+Stars?\s*\(([\d,]+)\)`
  - Files count: `Only show reviews with files\s*\(([\d,]+)\)`
- **Review Chunks**: Split by `^\*\s{2,}` (bullet items):
  - Flag/Country: `!\[Image \d+ : ([A-Z]{2})\]\(https?:\/\/fiverr-dev-res\.cloudinary\.com\/general_assets\/flags\/[^)]+\)`
  - Relative Date: `\b(\d+\s+(?:day|week|month|year)s?\s+ago)\b`
  - Rating: `\*\*([1-5](?:\.\d)?)\*\*`
  - Work sample: `https?:\/\/fiverr-res\.cloudinary\.com\/[^\s)]*t_delivery_large`
  - Seller response: `Seller's Response\s+([\s\S]*?)\s+Helpful\?`
