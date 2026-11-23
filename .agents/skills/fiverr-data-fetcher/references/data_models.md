# Data Models & Schemas

This document defines the core data representations used across the discovery, detail fetching, persistence, and export layers.

---

## 1. TypeScript Interfaces

### `SearchResultRecord` (Stage 1 Output)
Represents a single gig card scraped from a Fiverr search result page.

```typescript
export interface SearchResultRecord {
  url: string;                     // Canonical: https://www.fiverr.com/{user}/{slug}
  niche: string;                   // Search query string
  page_number: number;             // Fiverr search pagination index (1-based)
  page_position: number;           // Position within that specific page
  global_position: number;         // Continuous position in entire search crawl (1, 2, 3...)
  organic_position: number | null; // Null if sponsored, otherwise 1-based organic rank
  sponsored_position: number | null;// Null if organic, otherwise 1-based sponsored rank
  is_sponsored: boolean;           // True if marked "Ad" or "Promoted"
  seller_online: boolean;          // Online presence indicator
  card_title?: string;             // Title displayed on search card
  card_seller_name?: string;       // Display name from search card
  card_seller_username?: string;   // Clean username
  card_seller_level?: string;      // "Top Rated", "Level 2", "Level 1", "New Seller"
  card_rating?: number;            // Rating e.g. 4.9
  card_review_count?: number;      // Number of reviews e.g. 154
  card_price?: number;             // "Starting at $XX" value
  currency?: string;               // Usually "USD"
  thumbnail_url?: string;          // Cloudinary preview image URL
  badges: string[];                // ["Top Rated", "Vetted Pro", etc.]
}
```

### `GigResult` (Stage 2 Output & Master Entity)
Represents the full data payload extracted from a gig detail page, augmented with its search rank metadata.

```typescript
export interface GigResult {
  url: string;
  fetched_at: string;              // ISO-8601 UTC timestamp
  title: string;
  seller_name?: string;
  seller_username?: string;
  seller_level?: string;
  seller_country?: string;
  member_since?: string;
  average_response_time?: string;
  last_delivery?: string;
  rating?: number;
  review_count?: number;
  starting_price_usd?: number;
  hourly_rate_usd?: number;
  currency?: string;
  meta_description?: string;
  category_path?: string[];
  about_text?: string;
  packages: GigPackage[];
  packages_text?: string;
  faqs: GigFAQ[];
  faq_text?: string;
  review_summary?: string;         // JSON string with rating distribution
  visible_reviews?: GigReview[];
  reviews_text?: string;
  related_tags: string[];
  media_urls?: string[];
  gallery_count?: number;
  has_video?: boolean;
  json_ld?: any[];
  search?: GigSearchRecord;        // Linked Stage 1 search-card metadata
  error?: string;                  // Present if detail fetch failed
  raw_visible_text?: string;
}
```

### Sub-Entities

```typescript
export interface GigPackage {
  name: string;                    // "Basic", "Standard", "Premium"
  price_usd: number;
  description: string;
  delivery_days: number;
  revisions: string | number;      // e.g. 2, "Unlimited"
  deliverables: string[];          // List of features included
  features?: Record<string, any>;  // Key-value map of package table rows
}

export interface GigFAQ {
  question: string;
  answer: string;
}

export interface GigReview {
  buyer_name: string;
  buyer_country?: string;
  rating?: number;
  created_at?: string;             // e.g. "1 month ago"
  comment?: string;
  work_sample?: boolean;           // True if reviewer attached delivery image
  seller_response?: string;
}
```

---

## 2. Python Dataclass Equivalents (`fiverr_fetcher.py`)

```python
@dataclass
class SearchCardRecord:
    url: str
    niche: str
    page_number: int
    page_position: int
    global_position: int
    organic_position: int | None
    sponsored_position: int | None
    is_sponsored: bool
    seller_online: bool
    card_title: str | None = None
    card_seller_name: str | None = None
    card_seller_username: str | None = None
    card_seller_level: str | None = None
    card_rating: float | None = None
    card_review_count: int | None = None
    card_price: float | None = None
    currency: str | None = None
    thumbnail_url: str | None = None
    badges: list[str] = field(default_factory=list)

@dataclass
class GigRecord:
    url: str
    fetched_at: str
    title: str = ""
    seller_name: str | None = None
    seller_username: str | None = None
    seller_level: str | None = None
    seller_country: str | None = None
    member_since: str | None = None
    average_response_time: str | None = None
    last_delivery: str | None = None
    rating: float | None = None
    review_count: int | None = None
    starting_price_usd: float | None = None
    packages: list[dict[str, Any]] = field(default_factory=list)
    faqs: list[dict[str, str]] = field(default_factory=list)
    visible_reviews: list[dict[str, Any]] = field(default_factory=list)
    related_tags: list[str] = field(default_factory=list)
    has_video: bool = False
    gallery_count: int = 0
    error: str | None = None
```

---

## 3. Job Status Lifecycle

A crawl job progresses through discrete states recorded in the `jobs` table:

```
[queued]
   │
   ▼
[running] ──> stage: "discovering"      (Fetching Stage 1 search cards)
   │
   ▼
[running] ──> stage: "fetching_details" (Fetching Stage 2 gig detail pages)
   │
   ▼
[running] ──> stage: "analyzing"       (Computing market intelligence metrics)
   │
   ▼
[completed] ─> stage: "done"            (Exports generated, 100% finished)
   │
   (or [failed] / [cancelled])
```
