# HTTP Caching and ETags

HTTP caching lets a client reuse a stored response instead of downloading the same representation on every request. Correct caching can reduce latency, bandwidth, and server work.

## 1. Freshness with Cache-Control

A server can describe how a response may be cached with the `Cache-Control` header.

```http
Cache-Control: public, max-age=60
```

This tells shared caches and browsers that the response can be considered fresh for 60 seconds. The exact policy depends on the data and whether it is public or user-specific.

Common directives:

- `no-store`: do not store the response.
- `no-cache`: a stored response must be revalidated before reuse; it does not mean "do not store".
- `private`: browser/private caches may store it, but shared caches must not.
- `public`: shared caches may store it when otherwise permitted.
- `max-age=seconds`: freshness lifetime in seconds.

Never apply public caching to private account data or responses containing information that must not be shared between users.

## 2. Validators: ETag and If-None-Match

An ETag is an opaque validator for a particular representation. A client can send it back in a later request:

```http
GET /api/products/42 HTTP/1.1
If-None-Match: "product-42-v3"
```

If the representation has not changed, the server can reply:

```http
HTTP/1.1 304 Not Modified
ETag: "product-42-v3"
```

A 304 response has no response body. The client can reuse its previously stored representation. If the resource changed, the server normally returns the current representation with a successful status and a new ETag.

ETags are validators, not necessarily cryptographic hashes or security tokens. Treat them as opaque values.

## 3. Conditional requests with Fetch

The following example assumes the application already has a cached body and its ETag. It demonstrates the request flow; it does not implement a persistent cache.

```js
async function refreshProduct(productId, cachedProduct, cachedEtag) {
  const headers = {};

  if (cachedEtag) {
    headers["If-None-Match"] = cachedEtag;
  }

  const response = await fetch(
    `https://api.example.com/products/${encodeURIComponent(productId)}`,
    { headers }
  );

  if (response.status === 304 && cachedProduct) {
    return cachedProduct;
  }

  if (!response.ok) {
    throw new Error(`Request failed: HTTP ${response.status}`);
  }

  const product = await response.json();

  return {
    product,
    etag: response.headers.get("ETag")
  };
}
```

For a cross-origin browser request, the API's CORS policy may need to allow the `If-None-Match` request header and expose the `ETag` response header. Configure this on the server; do not try to bypass browser CORS checks.

## 4. Last-Modified and If-Modified-Since

Some servers use timestamps instead of ETags:

- Response: `Last-Modified: Wed, 16 Dec 2026 10:00:00 GMT`
- Request: `If-Modified-Since: Wed, 16 Dec 2026 10:00:00 GMT`

The server can return 304 when the resource has not changed since that time. ETags are generally more precise validators when timestamp granularity or concurrent updates matter.

## 5. Important distinctions

- `Cache-Control` describes caching and freshness policy.
- `ETag` identifies a representation version for validation.
- `If-None-Match` asks whether a representation matching the supplied validator is still current.
- `304 Not Modified` tells the client to reuse its stored representation.
- `no-cache` means revalidate; `no-store` means do not store.

## 6. Practice questions

1. What is the difference between `no-cache` and `no-store`?
2. Why does a 304 response not need to include the resource body?
3. What is the purpose of the `If-None-Match` request header?
4. When might `private` be safer than `public`?
5. Why should application code treat ETag values as opaque?

## Safety reminder

Choose cache policies based on data sensitivity and update frequency. Avoid shared caching for personalized responses unless the response is explicitly designed to be shared safely.
