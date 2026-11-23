# REST API Endpoints Reference

This document summarizes the server endpoints available for initiating, monitoring, and retrieving Fiverr market data fetches.

---

## 1. Background Jobs

### `POST /api/jobs`
Initiates a background crawler job.

**Request Body:**
```json
{
  "niche": "looker studio dashboard",
  "limit": 12
}
```

**Response (202 Accepted):**
```json
{
  "id": "job_1788522000000_abc12",
  "niche": "looker studio dashboard",
  "limit": 12,
  "status": "running",
  "stage": "discovering",
  "progress_percent": 5,
  "started_at": "2026-09-04T11:50:00.000Z"
}
```

---

### `GET /api/jobs/:id`
Retrieves live progress and lifecycle status of a crawl job.

**Response:**
```json
{
  "id": "job_1788522000000_abc12",
  "status": "completed",
  "stage": "done",
  "progress_percent": 100,
  "discovered_count": 12,
  "processed_count": 12,
  "success_count": 12,
  "failed_count": 0,
  "discovery_source": "Fiverr live data via public reader"
}
```

---

### `GET /api/jobs/:id/results`
Returns the paginated array of parsed gig detail records.

**Query Parameters:**
- `offset`: Starting index (default: 0).
- `limit`: Items per page (default: 20, max: 100).

---

## 2. One-Click Simple Workflows

### `POST /api/simple-workflows`
Runs the complete 3-phase automated pipeline: Crawl Market -> Semantic Audit -> AI Draft.

**Request Body:**
```json
{
  "niche": "ecommerce logo design",
  "quality": "recommended"
}
```
