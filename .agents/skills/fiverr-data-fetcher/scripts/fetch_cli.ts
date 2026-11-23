/**
 * CLI Helper Script for Fiverr Data Fetcher Skill
 *
 * Usage:
 *   npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts search --niche "looker studio" --limit 5
 *   npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts detail --url "https://www.fiverr.com/user/slug"
 *   npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts crawl --niche "power bi" --limit 3
 */

import "dotenv/config";
import { readerFetcher, normalizeGigUrl } from "../../../../src/fiverr_fetcher.js";

function parseArgs() {
  const args = process.argv.slice(2);
  const command = args[0] || "help";
  const options: Record<string, string> = {};

  for (let i = 1; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      const key = args[i].replace(/^--/, "");
      const value = args[i + 1] && !args[i + 1].startsWith("--") ? args[++i] : "true";
      options[key] = value;
    }
  }

  return { command, options };
}

async function run() {
  const { command, options } = parseArgs();

  console.log(`\n=== Fiverr Data Fetcher CLI [${command.toUpperCase()}] ===\n`);

  if (command === "search") {
    const niche = options.niche || "looker studio";
    const limit = parseInt(options.limit || "5", 10);
    console.log(`Discovering search cards for niche: "${niche}" (limit: ${limit})...`);

    const outcome = await readerFetcher.discoverSearch(niche, limit);
    console.log(`\nDiscovery Source: ${outcome.source}`);
    console.log(`Pages Scanned: ${outcome.pages_scanned}`);
    console.log(`Available in Market: ${outcome.available_results ?? "unknown"}`);
    console.log(`Discovered Cards: ${outcome.records.length}\n`);

    outcome.records.forEach((card, idx) => {
      console.log(`[#${idx + 1}] Rank ${card.global_position} | ${card.is_sponsored ? "[SPONSORED]" : "[ORGANIC]"}`);
      console.log(`  Title:   ${card.card_title || "(no title)"}`);
      console.log(`  Seller:  @${card.card_seller_username} (${card.card_seller_level || "No Level"})`);
      console.log(`  Rating:  ★ ${card.card_rating ?? "N/A"} (${card.card_review_count ?? 0} reviews)`);
      console.log(`  Price:   $${card.card_price ?? "N/A"}`);
      console.log(`  URL:     ${card.url}\n`);
    });
  } else if (command === "crawl") {
    const niche = options.niche || "looker studio";
    const limit = parseInt(options.limit || "3", 10);
    console.log(`Running complete 2-stage crawl for: "${niche}" (limit: ${limit})...\n`);

    const outcome = await readerFetcher.crawl(niche, limit, {
      onProgress: (p) => {
        process.stdout.write(
          `\rProgress: ${Math.round(p.progress_percent || 0)}% | Discovered: ${p.discovered_count} | Success: ${p.success_count} | Failed: ${p.failed_count}`
        );
      },
    });

    console.log("\n\nCrawl Completed!");
    console.log(`Source: ${outcome.discoverySource}`);
    console.log(`Total Gigs Processed: ${outcome.results.length}`);
    console.log(`Success Count: ${outcome.successCount}, Failed Count: ${outcome.failedCount}\n`);

    outcome.results.slice(0, 3).forEach((gig, idx) => {
      console.log(`--- Gig #${idx + 1}: ${gig.title} ---`);
      console.log(`Seller: ${gig.seller_name || gig.seller_username} from ${gig.seller_country || "Unknown"}`);
      console.log(`Price: $${gig.starting_price_usd} | Packages: ${gig.packages?.length ?? 0} | FAQs: ${gig.faqs?.length ?? 0}`);
      console.log(`Tags: ${gig.related_tags?.slice(0, 5).join(", ")}\n`);
    });
  } else if (command === "detail") {
    const rawUrl = options.url;
    if (!rawUrl) {
      console.error("Error: Please provide a gig URL with --url <fiverr_url>");
      process.exit(1);
    }
    const url = normalizeGigUrl(rawUrl);
    if (!url) {
      console.error(`Error: Invalid or unparseable gig URL: "${rawUrl}"`);
      process.exit(1);
    }
    console.log(`Fetching gig detail for: ${url}...`);
    // discoverSearch with 1 to use internal pipeline or direct crawl
    const parts = url.split("/");
    const slug = parts[parts.length - 1];
    const outcome = await readerFetcher.crawl(slug.replace(/-/g, " "), 1);
    const match = outcome.results.find((g) => g.url === url) || outcome.results[0];

    if (!match) {
      console.log("No gig found or fetch returned empty.");
    } else {
      console.log(`\nTitle: ${match.title}`);
      console.log(`Seller: ${match.seller_name} (@${match.seller_username}) - ${match.seller_level}`);
      console.log(`Country: ${match.seller_country} | Rating: ★ ${match.rating} (${match.review_count} reviews)`);
      console.log(`Packages Count: ${match.packages?.length}`);
      match.packages?.forEach((p) => {
        console.log(`  - Tier [${p.name}]: $${p.price_usd} (${p.delivery_days} days) - ${p.description}`);
      });
      console.log(`FAQs Count: ${match.faqs?.length}`);
      console.log(`Tags: ${match.related_tags?.join(", ")}`);
    }
  } else {
    console.log(`Usage:
  npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts search --niche "<query>" [--limit <num>]
  npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts crawl  --niche "<query>" [--limit <num>]
  npx tsx .agents/skills/fiverr-data-fetcher/scripts/fetch_cli.ts detail --url "<fiverr_url>"
    `);
  }
}

run().catch((err) => {
  console.error("\nExecution failed:", err);
  process.exit(1);
});
