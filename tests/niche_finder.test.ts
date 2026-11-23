import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateNOI,
  classifyNOI,
  generateLongTailNiches,
  computeRecencyScore,
  nicheFinderEngine,
  CATEGORIES_TAXONOMY,
} from "../src/niche_finder.js";

test("calculateNOI computes exact mathematical formula from user spec", () => {
  // Enhanced Formula: NOI = (Avg OIQ × Low-Review Gigs on P1 × Recency Score) / Total Services × 1,000
  const noi = calculateNOI({
    avgOiq: 4.0,
    lowReviewGigsP1: 8,
    recencyScore: 8.5,
    totalServices: 800,
  });
  // (4.0 * 8 * 8.5 / 800) * 1000 = (272 / 800) * 1000 = 340.0
  assert.equal(noi, 340.0);
});

test("calculateNOI handles saturated high-competition market correctly", () => {
  // Saturated mega market: 40,000 services, only 1 low-review gig on P1
  const noi = calculateNOI({
    avgOiq: 5.0,
    lowReviewGigsP1: 1,
    recencyScore: 8.0,
    totalServices: 40000,
  });
  // (5.0 * 1 * 8.0 / 40000) * 1000 = (40 / 40000) * 1000 = 1.0
  assert.equal(noi, 1.0);
  const classification = classifyNOI(noi);
  assert.equal(classification.verdict, "saturated");
});

test("calculateNOI handles edge cases: zero low reviews, zero OIQ, and zero services", () => {
  // Zero low review gigs on P1 -> impossible for new seller to rank
  const zeroLowRev = calculateNOI({
    avgOiq: 4.0,
    lowReviewGigsP1: 0,
    recencyScore: 9.0,
    totalServices: 1000,
  });
  assert.equal(zeroLowRev, 0);

  // Zero OIQ -> zero buyer queue demand
  const zeroOiq = calculateNOI({
    avgOiq: 0,
    lowReviewGigsP1: 5,
    recencyScore: 9.0,
    totalServices: 1000,
  });
  assert.equal(zeroOiq, 0);

  // Zero total services -> denominator protected from division by zero
  const zeroServices = calculateNOI({
    avgOiq: 3.0,
    lowReviewGigsP1: 4,
    recencyScore: 8.0,
    totalServices: 0,
  });
  assert(Number.isFinite(zeroServices));
  assert(zeroServices > 0);
});

test("classifyNOI categorizes into Golden, High, Moderate, and Saturated", () => {
  assert.equal(classifyNOI(50).verdict, "golden");
  assert.equal(classifyNOI(35).verdict, "golden");
  assert.equal(classifyNOI(20).verdict, "high");
  assert.equal(classifyNOI(15).verdict, "high");
  assert.equal(classifyNOI(10).verdict, "moderate");
  assert.equal(classifyNOI(5).verdict, "moderate");
  assert.equal(classifyNOI(3).verdict, "saturated");
});

test("generateLongTailNiches produces targeted long-tail variations", () => {
  const niches = generateLongTailNiches("crypto");
  assert(niches.length >= 8);
  assert(niches.some((n) => n.includes("crypto") && n.includes("automation")));
  assert(niches.some((n) => n.includes("crypto") && n.includes("api")));
});

test("CATEGORIES_TAXONOMY contains comprehensive categories and subcategories", () => {
  assert(CATEGORIES_TAXONOMY.length >= 6);
  const prog = CATEGORIES_TAXONOMY.find((c) => c.id === "programming-tech");
  assert(prog);
  assert(prog.subcategories.some((s) => s.id === "python"));
  assert(prog.subcategories.some((s) => s.id === "shopify"));

  const dataCat = CATEGORIES_TAXONOMY.find((c) => c.id === "data");
  assert(dataCat);
  assert(dataCat.subcategories.some((s) => s.id === "looker-studio"));
});

test("computeRecencyScore calculates delivery velocity from gigs", () => {
  const sampleGigs: any[] = [
    { last_delivery: "1 day ago" },
    { last_delivery: "2 days ago" },
    { last_delivery: "5 days ago" },
  ];
  const rec = computeRecencyScore(sampleGigs);
  assert(rec.score >= 7.0);
  assert(rec.details.includes("3/3 gigs delivered within 7 days"));
});

test("nicheFinderEngine.scan runs 1-click scan and returns ranked opportunities", async () => {
  const outcome = await nicheFinderEngine.scan({
    category: "programming-tech",
    subcategory: "python",
    limit: 5,
    live: false,
  });

  assert(outcome.results.length > 0);
  assert(typeof outcome.average_noi === "number");
  assert(outcome.top_golden_niche);
  assert(["market-estimate", "cached", "live-fiverr"].includes(outcome.results[0].data_source || ""));

  // Results should be strictly sorted descending by NOI
  for (let i = 0; i < outcome.results.length - 1; i++) {
    assert(outcome.results[i].noi >= outcome.results[i + 1].noi);
  }

  // Check structure of first item
  const first = outcome.results[0];
  assert(first.niche);
  assert(typeof first.avg_oiq === "number");
  assert(typeof first.low_review_p1_count === "number");
  assert(typeof first.recency_score === "number");
  assert(typeof first.total_services === "number");
  assert(typeof first.noi === "number");
  assert(["golden", "high", "moderate", "saturated"].includes(first.verdict));
});

test("nicheFinderEngine.scan handles custom query seeds", async () => {
  const outcome = await nicheFinderEngine.scan({
    query: "notion",
    limit: 5,
    live: false,
  });

  assert(outcome.results.length > 0);
  assert(outcome.results.every((r) => r.niche.toLowerCase().includes("notion")));
});

