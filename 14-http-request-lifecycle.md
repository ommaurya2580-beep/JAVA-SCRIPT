# HTTP Request and Response Lifecycle

This guide follows a typical browser request from a URL to the response available to JavaScript. It focuses on the main concepts rather than every implementation detail.

## 1. Start with a URL

A URL identifies a resource and may include:
- Scheme: `https`
- Host: `api.example.com`
- Port: usually 443 for HTTPS
- Path: `/api/products`
- Query string: `?category=books`

The browser first determines how to reach the host.

## 2. Resolve the hostname

DNS (Domain Name System) helps resolve a hostname such as `api.example.com` to an IP address. The browser or operating system may use a cached DNS result.

DNS resolution does not itself send the HTTP request; it helps the client locate the server.

## 3. Establish a connection

For a typical HTTPS connection over TCP:
1. The client establishes a TCP connection with the server.
2. TLS negotiates encryption and verifies the server certificate.
3. The client and server can then exchange HTTP messages securely.

HTTP/3 uses QUIC over UDP instead of TCP, so the exact connection setup differs.

## 4. Send the HTTP request

A request contains a method, path, headers, and sometimes a body.

Example:

```http
GET /api/products?category=books HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer <token>
```

A POST request commonly includes a body:

```http
POST /api/products HTTP/1.1
Host: api.example.com
Content-Type: application/json

{"name":"Notebook","price":120}
```

Never place real credentials or access tokens in learning examples or public repositories.

## 5. Server processes the request

A typical backend may:
1. Receive the request at a web server or API gateway.
2. Match the method and route.
3. Run middleware such as logging, authentication, and validation.
4. Execute application or business logic.
5. Read or write data through a database when required.
6. Build an HTTP response.

The exact order depends on the backend framework and architecture.

## 6. Receive and inspect the response

A response contains a status code, headers, and optionally a body.

```http
HTTP/1.1 200 OK
Content-Type: application/json

[{"id":1,"name":"Notebook"}]
```

In browser JavaScript:

```js
async function getProducts() {
  const response = await fetch("/api/products");

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

getProducts()
  .then((products) => console.log(products))
  .catch((error) => console.error(error.message));
```

Important: `fetch()` normally rejects for network-level failures, but an HTTP error status such as 404 or 500 still produces a Response. Check `response.ok` or `response.status` yourself.

## 7. What can affect the lifecycle?

- DNS failure: the hostname cannot be resolved.
- Connection failure: the server cannot be reached.
- TLS failure: secure connection setup or certificate validation fails.
- Timeout: the client stops waiting for a response.
- CORS policy: browser JavaScript may be prevented from reading a cross-origin response.
- HTTP error: the server responds with a status such as 404 or 500.
- Invalid response data: the body may not contain the format the client expects.

These failures happen at different layers, so inspect the browser Network panel and server logs rather than treating every problem as an API error.

## 8. Practice questions

1. What problem does DNS solve?
2. What is the purpose of TLS in HTTPS?
3. Which parts make up a basic HTTP request?
4. Why should code check `response.ok` after calling `fetch()`?
5. How is a network failure different from an HTTP 404 response?
6. Does every HTTPS connection use TCP?

**Key takeaway:** DNS helps locate the server, the connection provides a path to communicate, HTTP carries the request and response, and the application decides how to process the result.
