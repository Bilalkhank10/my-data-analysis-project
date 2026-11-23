import asyncio
import os
import sys
import json
import httpx
from bs4 import BeautifulSoup

sys.path.insert(0, os.path.join(os.getcwd(), 'fiverr-niche-fetcher'))
from fiverr_fetcher import FiverrNicheFetcher, parse_gig_page

async def main():
    fetcher = FiverrNicheFetcher()
    print("=== STAGE 1: SEARCH DISCOVERY ===")
    niche = "ai agent automation"
    discovery = await fetcher.discover_search(niche, limit=5)
    print(f"Discovered: {len(discovery.records)} gig cards for niche '{niche}'\n")

    headers = {
        'Accept': 'text/markdown',
        'User-Agent': 'Mozilla/5.0 (compatible; GigCraft/1.0)',
        'X-Return-Format': 'markdown'
    }

    full_results = []
    print("=== STAGE 2: DEEP GIG DETAILS EXTRACTION ===")
    async with httpx.AsyncClient(timeout=45.0, follow_redirects=True) as client:
        for idx, card in enumerate(discovery.records, 1):
            print(f"\n[{idx}/{len(discovery.records)}] Fetching: {card.url}")
            jina_url = f"https://r.jina.ai/{card.url}"
            try:
                resp = await client.get(jina_url, headers=headers)
                md = resp.text
                gig = parse_gig_page(
                    url=card.url,
                    html='',
                    visible_text=md,
                    page_title=card.card_title or '',
                    fetch_method='reader',
                    source_markdown=md,
                )
                data = gig.to_dict()
                
                # Combine search card metadata if missing
                item = {
                    "rank": idx,
                    "title": data.get("title") or card.card_title,
                    "url": card.url,
                    "seller": {
                        "username": card.card_seller_username or data.get("seller_username"),
                        "name": data.get("seller_name") or card.card_seller_name,
                        "level": card.card_seller_level,
                        "country": data.get("seller_country"),
                        "member_since": data.get("member_since"),
                        "avg_response_time": data.get("average_response_time"),
                        "last_delivery": data.get("last_delivery"),
                    },
                    "metrics": {
                        "rating": card.card_rating or data.get("rating"),
                        "review_count": card.card_review_count or data.get("review_count"),
                        "starting_price": data.get("starting_price") or card.card_price,
                        "currency": "USD"
                    },
                    "packages": data.get("packages") or [],
                    "faqs": data.get("faqs") or [],
                    "related_tags": data.get("related_tags") or [],
                    "description": (data.get("description") or "")[:500]
                }
                full_results.append(item)

                print(f" -> Title: {item['title']}")
                print(f" -> Seller: @{item['seller']['username']} ({item['seller']['level']}) from {item['seller']['country']}")
                print(f" -> Starting Price: ${item['metrics']['starting_price']} | Rating: {item['metrics']['rating']} ({item['metrics']['review_count']} reviews)")
                print(f" -> Packages Extracted: {len(item['packages'])}")
                for p in item['packages']:
                    print(f"    - {p.get('name')}: ${p.get('price')} ({p.get('delivery_days')}d delivery) - {p.get('title') or p.get('description', '')[:60]}")
                print(f" -> FAQs: {len(item['faqs'])} items")
                print(f" -> Related Tags: {', '.join(item['related_tags'][:6])}")

            except Exception as e:
                print(f" -> Error fetching {card.url}: {e}")

    # Save to file
    out_file = os.path.join(os.getcwd(), "data", "scraped_ai_agent_gigs.json")
    os.makedirs(os.path.dirname(out_file), exist_ok=True)
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(full_results, f, indent=2, ensure_ascii=False)
    print(f"\nSaved {len(full_results)} gig records to {out_file}")

if __name__ == "__main__":
    asyncio.run(main())
