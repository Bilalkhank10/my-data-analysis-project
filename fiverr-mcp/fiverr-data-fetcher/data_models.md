# Data Models & Schemas

This document defines the core data representations used across the discovery, detail fetching, persistence, and export layers.

---

## 1. Search Result Record (Stage 1 Output)

Represents a single gig card scraped from a Fiverr search result page:

- `url`: Canonical URL (`https://www.fiverr.com/{user}/{slug}`).
- `niche`: Search query string.
- `page_number`: Search pagination index (1-based).
- `page_position`: Position within that specific page.
- `global_position`: Continuous monotonic position in the entire search crawl (1, 2, 3...).
- `organic_position`: Null if sponsored, otherwise 1-based organic rank.
- `sponsored_position`: Null if organic, otherwise 1-based sponsored rank.
- `is_sponsored`: Boolean (true if marked "Ad" or "Promoted").
- `seller_online`: Online presence indicator boolean.
- `card_title`: Title displayed on search card.
- `card_seller_name`: Display name from search card.
- `card_seller_username`: Clean username.
- `card_seller_level`: Seller level badge ("Top Rated", "Level 2", "Level 1", "New Seller").
- `card_rating`: Floating-point rating e.g. 4.9.
- `card_review_count`: Total number of reviews e.g. 154.
- `card_price`: Starting price in USD.
- `thumbnail_url`: Cloudinary preview image URL.
- `badges`: List of badges ("Top Rated", "Vetted Pro", etc.).

---

## 2. Gig Result Record (Stage 2 Output)

Represents the complete extracted gig detail record:

- `url`: Canonical URL.
- `fetched_at`: ISO-8601 UTC timestamp.
- `title`: Extracted title.
- `seller_name`: Seller display name.
- `seller_username`: Seller username.
- `seller_level`: Seller level tier.
- `seller_country`: Country of seller (from "From <Country>").
- `member_since`: Registration date string.
- `average_response_time`: Average response time string.
- `last_delivery`: Last order delivery timeframe.
- `rating`: Overall star rating.
- `review_count`: Total review count.
- `starting_price_usd`: Minimum price among packages.
- `hourly_rate_usd`: Hourly rate if available.
- `packages`: List of 3 packages (Basic, Standard, Premium), each with:
  - `name`: Tier name.
  - `price_usd`: Price in USD.
  - `description`: Scope description.
  - `delivery_days`: Estimated delivery turnaround in days.
  - `revisions`: Allowed revisions (number or "Unlimited").
  - `deliverables`: Array of checklist items included.
- `faqs`: List of FAQ objects with `question` and `answer`.
- `visible_reviews`: List of recent buyer reviews:
  - `buyer_name`: Reviewer username.
  - `buyer_country`: Reviewer country flag.
  - `rating`: Star score.
  - `created_at`: Relative timeframe (e.g. "2 weeks ago").
  - `comment`: Full text review.
  - `work_sample`: Boolean indicating if delivered asset is displayed.
  - `seller_response`: Text of seller's public reply if present.
- `related_tags`: Array of niche keywords listed by seller.
- `gallery_count`: Number of media assets.
- `has_video`: Boolean indicating if video portfolio is present.
- `search`: Stage 1 search-card metadata and rank position.
