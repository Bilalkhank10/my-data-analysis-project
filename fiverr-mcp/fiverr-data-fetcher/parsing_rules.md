# Parsing Rules & RegEx Reference

This reference documents the parsing logic and regular expressions applied to the Markdown returned by the Jina Reader proxy.

---

## 1. URL Normalization Rules (`normalizeGigUrl` / `normalize_gig_url`)

### Master Gig URL RegEx
```regex
https?:\/\/(?:www\.)?fiverr\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_-]+(?:\?[^)\s\]]*)?
```

### URL Cleaning Steps
1. Unescape HTML entities (`&amp;` -> `&`).
2. Unwrap Redirect Proxies (extract DuckDuckGo `uddg` parameter).
3. Confirm host is strictly `fiverr.com` or `www.fiverr.com`.
4. Deconstruct path into `/{username}/{gig-slug}`.
5. Filter out reserved system routes (`about_us`, `categories`, `pro`, `search`, `login`, etc.).
6. Output canonical clean URL: `https://www.fiverr.com/{username}/{gig-slug}`.

---

## 2. Search Page RegEx Patterns

- **Available Results Total**: `\b([\d,]+)\s+results?\b`
- **Card Rating & Review Count**: `\*\*([1-5](?:\.\d)?)\*\*\s*\(([\d,]+)`
- **Starting Price**: `(?:from|starting at)\s*\$\s*([\d,.]+)`
- **Badges**: `\b(Vetted Pro|Top Rated|Level\s*[12]|Fiverr's Choice|Pro)\b`
- **Sponsored Flag**: `^\s*(?:ad|promoted)\s*$` (multiline)
- **Seller Online**: checks `seller_online=true` query param or text line `online`

---

## 3. Detail Page RegEx Patterns

- **Title**: `#\s+(.+?)$` (H1 markdown heading) or `Title:\s*(.+?)$`
- **Seller Name**: `Get to know\s+([^\n\r]+)`
- **Seller Country**: `(?:^|\n)From\s*(?:\n\s*)?([^\n\r$€£0-9]+)`
- **Member Since**: `Member since\s*(?:\n\s*)?([^\n\r]+)`
- **Average Response Time**: `Avg\.? response time\s*:?\s*(?:\n\s*)?([^\n\r]+)`
- **Last Delivery**: `Last delivery\s*(?:\n\s*)?([^\n\r]+)`
- **Packages**: Parsed from `## Compare packages` markdown table
- **FAQs**: Parsed from `## Frequently Asked Questions`
- **Reviews**: Parsed from `## [\d,]+ reviews for this gig`
