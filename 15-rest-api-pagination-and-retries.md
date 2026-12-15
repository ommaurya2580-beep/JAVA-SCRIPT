# REST API Pagination and Retry Strategies

This guide explains two common techniques used when consuming backend APIs: pagination and safe retries.

## 1. Why pagination matters

An endpoint that returns every record at once can create large responses and slow clients. Pagination lets a client request a smaller portion of the result set.

Two common styles are:

- **Page-based:** request a page number and page size, such as `?page=2&limit=20`.
- **Cursor-based:** request records after an opaque cursor returned by the previous response.

Example page-based response:

```json
{
  "items": [{ "id": 21, "name": "Notebook" }],
  "page": 2,
  "limit": 20,
  "total": 85,
  "totalPages": 5
}
```

The exact response shape depends on the API contract. Do not assume every API uses the same field names.

## 2. Request one page with Fetch

```js
async function loadProducts(page = 1, limit = 20) {
  const url = new URL("https://api.example.com/products");
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}

loadProducts(2, 20)
  .then((result) => console.log(result.items))
  .catch((error) => console.error(error.message));
```

## 3. Retry only when it makes sense

A temporary network failure or a server response such as 503 may be transient. A 400 or 404 usually needs a corrected request, not an automatic retry.

Important rules:

- Set a small maximum retry count.
- Use a delay that increases between attempts (exponential backoff).
- Add random jitter to avoid many clients retrying simultaneously.
- Respect the `Retry-After` header when supplied.
- Retry non-idempotent operations such as POST only when the API provides an idempotency mechanism or guarantees safe replay.

## 4. Simple bounded retry example

This example retries a GET request after selected transient failures. It does not retry every HTTP error.

```js
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, maxRetries = 3) {
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const response = await fetch(url);

      if (response.ok) {
        return await response.json();
      }

      const retryable = [429, 502, 503, 504].includes(response.status);
      if (!retryable || attempt === maxRetries) {
        throw new Error(`Request failed: HTTP ${response.status}`);
      }

      const retryAfter = Number(response.headers.get("Retry-After"));
      const backoffMs = 500 * 2 ** attempt;
      const jitterMs = Math.floor(Math.random() * 250);
      const delayMs = Number.isFinite(retryAfter) && retryAfter > 0
        ? retryAfter * 1000
        : backoffMs + jitterMs;

      await sleep(delayMs);
    } catch (error) {
      if (attempt === maxRetries || error.name !== "TypeError") {
        throw error;
      }

      const backoffMs = 500 * 2 ** attempt;
      const jitterMs = Math.floor(Math.random() * 250);
      await sleep(backoffMs + jitterMs);
    }
  }
}

fetchWithRetry("https://api.example.com/products?page=1")
  .then(console.log)
  .catch((error) => console.error(error.message));
```

## 5. Interview notes

- **Pagination** limits the amount of data returned in one response.
- **Offset/page pagination** is simple but can shift when records are inserted or deleted between requests.
- **Cursor pagination** is often more stable for frequently changing datasets.
- **Exponential backoff** increases the wait after repeated failures.
- **Idempotency** means repeating an operation has the same intended effect as performing it once.

## 6. Practice

1. Why should an API avoid returning an unbounded collection?
2. What is one difference between page-based and cursor-based pagination?
3. Which HTTP responses might justify a retry?
4. Why should a client use jitter with exponential backoff?
5. Why can retrying a payment POST request be dangerous without an idempotency key?

## 7. Safety reminder

Use the pagination and retry rules documented by the API you are calling. Avoid aggressive retry loops, respect rate limits, and never assume that repeating a write request is safe.
