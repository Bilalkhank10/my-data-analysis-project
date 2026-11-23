"""CLI test utility for Fiverr Data Fetcher skill.

Usage:
    python test_fetch.py search "looker studio" --limit 5
    python test_fetch.py detail "https://www.fiverr.com/user/slug"
    python test_fetch.py crawl "power bi dashboard" --limit 3
"""

import argparse
import asyncio
import os
import sys

# Ensure local directory is in path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fiverr_fetcher import FiverrNicheFetcher, normalize_gig_url


async def handle_search(args):
    fetcher = FiverrNicheFetcher()
    print(f"\n[SEARCH] Query: '{args.query}', Limit: {args.limit}")
    discovery = await fetcher.discover_search(args.query, limit=args.limit)
    print(f"Source: {discovery.source}")
    print(f"Pages Scanned: {discovery.pages_scanned}")
    print(f"Available Results: {discovery.available_results}")
    print(f"Cards Found: {len(discovery.records)}\n")

    for idx, card in enumerate(discovery.records, 1):
        sp = "[SPONSORED]" if card.is_sponsored else "[ORGANIC]"
        print(f"{idx}. {sp} Pos {card.global_position}: {card.card_title or '(No Title)'}")
        print(f"   Seller: @{card.card_seller_username} ({card.card_seller_level or 'No Level'})")
        print(f"   Price:  ${card.card_price or 'N/A'} | Rating: ★ {card.card_rating or 'N/A'} ({card.card_review_count or 0})")
        print(f"   URL:    {card.url}\n")


async def handle_detail(args):
    url = normalize_gig_url(args.url)
    if not url:
        print(f"Error: Invalid or non-gig Fiverr URL: {args.url}")
        sys.exit(1)

    fetcher = FiverrNicheFetcher()
    print(f"\n[DETAIL] Fetching: {url}")
    res = await fetcher.fetch_gig_details(url)
    if not res:
        print("Failed to fetch gig details.")
        return

    print(f"Title:    {res.get('title')}")
    print(f"Seller:   {res.get('seller_name')} (@{res.get('seller_username')}) - {res.get('seller_level')}")
    print(f"Country:  {res.get('seller_country')} | Last delivery: {res.get('last_delivery')}")
    print(f"Rating:   ★ {res.get('rating')} ({res.get('review_count')} reviews)")
    print(f"Price:    ${res.get('starting_price_usd')}")
    print(f"Packages: {len(res.get('packages', []))}")
    for p in res.get("packages", []):
        print(f"  - [{p.get('name')}]: ${p.get('price_usd')} ({p.get('delivery_days')} days) - {p.get('description')}")
    print(f"FAQs:     {len(res.get('faqs', []))}")
    print(f"Tags:     {', '.join(res.get('related_tags', []))}\n")


async def handle_crawl(args):
    fetcher = FiverrNicheFetcher()
    print(f"\n[CRAWL] Niche: '{args.query}', Limit: {args.limit}")

    def on_progress(p):
        pct = p.get("progress_percent", 0)
        proc = p.get("processed_count", 0)
        disc = p.get("discovered_count", 0)
        print(f"Progress: {pct:.1f}% | Discovered: {disc} | Processed: {proc}")

    results = await fetcher.crawl(args.query, limit=args.limit, on_progress=on_progress)
    print("\nCrawl Finished!")
    print(f"Total Processed: {results.get('processed_count')}")
    print(f"Success: {results.get('success_count')}, Failed: {results.get('failed_count')}\n")


def main():
    parser = argparse.ArgumentParser(description="Fiverr Data Fetcher CLI Tester")
    subparsers = parser.add_subparsers(dest="command", required=True)

    search_parser = subparsers.add_parser("search", help="Search Fiverr gigs")
    search_parser.add_argument("query", help="Niche keyword")
    search_parser.add_argument("--limit", type=int, default=5, help="Number of cards to discover")

    detail_parser = subparsers.add_parser("detail", help="Fetch a single gig detail page")
    detail_parser.add_argument("url", help="Fiverr gig URL")

    crawl_parser = subparsers.add_parser("crawl", help="Run full 2-stage crawl")
    crawl_parser.add_argument("query", help="Niche keyword")
    crawl_parser.add_argument("--limit", type=int, default=3, help="Max gigs to crawl")

    args = parser.parse_args()

    if args.command == "search":
        asyncio.run(handle_search(args))
    elif args.command == "detail":
        asyncio.run(handle_detail(args))
    elif args.command == "crawl":
        asyncio.run(handle_crawl(args))


if __name__ == "__main__":
    main()
