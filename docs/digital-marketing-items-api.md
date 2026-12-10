# Digital Marketing Items API — Frontend Requirements

**For:** Backend team  **From:** Frontend  **Status:** Frontend is built against mock data in exactly this shape. Once these endpoints are live, we only flip one env flag.

## 1. Overview

The Digital Marketing section currently only has Case Studies (existing `/api/projects` API — **do not change**). We are adding two new categories managed from the Admin Portal and shown on the website:

| Category value (API)                 | Label                              |
| ------------------------------------ | ---------------------------------- |
| `projects`                           | Projects                           |
| `ecommerce_marketplace_management`   | E-commerce Marketplace Management  |

Both categories share **one resource**: `digital-marketing-items`, filtered by `category`.

## 2. Conventions (same as existing APIs)

- Base URL: `{BACKEND_URL}/api`
- Success envelope: `{ "success": true, "data": <payload>, "timestamp": "..." }` — frontend reads `response.data.data`.
- Admin endpoints require `Authorization: Bearer <accessToken>` (existing auth + 401 refresh flow). Public endpoints need no auth.
- Dates: ISO 8601 strings (UTC).

## 3. Item object

```json
{
  "id": "b7c1…",
  "slug": "fashion-brand-growth-campaign",
  "title": "Fashion Brand Growth Campaign",
  "industry": "Fashion & Apparel",
  "category": "projects",
  "websiteType": "E-commerce",
  "services": ["SEO", "Google Ads", "Social Media"],
  "description": "<h2>Overview</h2><p>…</p>",
  "image": "https://<s3-or-cdn>/digital-marketing/abc.webp",
  "createdAt": "2026-10-01T10:00:00.000Z",
  "updatedAt": "2026-10-02T09:00:00.000Z"
}
```

| Field         | Type       | Rules |
| ------------- | ---------- | ----- |
| `title`       | string     | required, trimmed, max ~150 |
| `industry`    | string     | required, max ~100 |
| `category`    | enum       | required: `projects` \| `ecommerce_marketplace_management` |
| `websiteType` | string     | required, max ~100 |
| `services`    | string[]   | required, **min 1**, each trimmed, de-duplicated |
| `description` | string     | required, **HTML** from a rich-text editor (`h2`, `h3`, `p`, `strong`, `em`, `ul`, `ol`, `li`, `br`). Please **sanitize on save** (allow-list tags); frontend also sanitizes on render |
| `image`       | file → URL | required on create, optional on update. jpg/jpeg, png, webp, **max 5 MB**. Return a full public URL |
| `slug`        | string     | server-generated from `title`, **unique** (append suffix on collision), URL-safe. Should not change on update unless title changes (your call, but old links should not break ideally) |

`id` can be any string/UUID/ObjectId. `createdAt` is shown in the admin table.

## 4. Admin endpoints (auth required)

### 4.1 List
`GET /api/admin/digital-marketing-items?category=&page=&limit=&search=`

- `category` — optional; frontend always sends it.
- `search` — case-insensitive match on `title`.
- `page` (default 1), `limit` (default 10; frontend sends 10).
- Sort: `createdAt` **descending**.

Response `data`:
```json
{
  "items": [ <Item>, … ],
  "total": 23,
  "page": 1,
  "limit": 10,
  "totalPages": 3
}
```
(Frontend also tolerates a plain array or `pagination: { total, page, limit, totalPages }`, but please use the shape above.)

### 4.2 Get one
`GET /api/admin/digital-marketing-items/:id` → `data: <Item>`; `404` if not found.

### 4.3 Create
`POST /api/admin/digital-marketing-items` — `multipart/form-data`

| Form field    | Notes |
| ------------- | ----- |
| `title`       | text |
| `industry`    | text |
| `category`    | text (enum above) |
| `websiteType` | text |
| `services`    | **JSON-encoded string array**, e.g. `["SEO","Google Ads"]` |
| `description` | HTML string |
| `image`       | file (required) |

Response: `201`, `data: <Item>`.

### 4.4 Update
`PUT /api/admin/digital-marketing-items/:id` — `multipart/form-data`, same fields as create.
`image` is optional: if omitted, keep the existing image (and delete the old file if a new one is uploaded). Response `data: <Item>`.

### 4.5 Delete
`DELETE /api/admin/digital-marketing-items/:id` → `data: { "id": "…" }` (or empty success). Please also remove the stored image.

## 5. Public endpoints (website, no auth)

### 5.1 List
`GET /api/digital-marketing-items?category=&page=&limit=`
Same response shape as 4.1. Frontend sends `limit=3` (home page preview) and `limit=9` (full page with "Load more"), so `totalPages` must be correct. Same sort (newest first).

### 5.2 Detail by slug
`GET /api/digital-marketing-items/:slug` → `data: <Item>`; `404` if not found.

## 6. Validation errors

On `400/422`, please return field-level errors so the form can show them next to the matching input:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "title", "message": "Title is required" },
    { "field": "services", "message": "At least one service is required" },
    { "field": "image", "message": "Image must be jpg, png or webp (max 5MB)" }
  ]
}
```
`field` must match the field names in section 3. (An object form `{ "errors": { "title": "…" } }` is also accepted.) Other errors: `401` unauthenticated, `404` not found, `413` image too large, `500` with a `message`.

## 7. Other notes

- **CORS:** allow the frontend origins (localhost:3000/3001, stage, prod) for `GET/POST/PUT/DELETE` and the `Authorization` header, including multipart.
- **Image storage:** same S3 bucket/approach as the existing upload API (e.g. folder `digital-marketing/`). URLs must be publicly readable.
- **Do not touch** the existing Case Study data/API (`/api/projects`, service `case-studies`).

## 8. Frontend integration switch

Frontend calls are in `src/lib/api.js` (`getDigitalMarketingItems`, `getDigitalMarketingItem`, `createDigitalMarketingItem`, `updateDigitalMarketingItem`, `deleteDigitalMarketingItem`). Endpoint paths and category values live in `src/lib/digitalMarketingConstants.js`. When the backend is ready we set `NEXT_PUBLIC_DM_USE_MOCK=false`.

If anything in this contract is inconvenient (field names, list shape, error format), tell us now and we will adapt on the frontend — just send the final spec.
