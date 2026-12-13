# CORS (Cross-Origin Resource Sharing)

CORS is a browser security mechanism that controls whether JavaScript running on one origin can read a response from another origin.

An **origin** is the combination of scheme, host, and port. For example, `http://localhost:3000` and `http://localhost:5000` are different origins because their ports differ.

## 1. Why CORS exists

Suppose a frontend at `http://localhost:3000` calls an API at `http://localhost:5000`. The browser checks whether the API response includes suitable CORS headers.

CORS is enforced by browsers. It is not an authentication system, and it does not replace authorization or server-side access control.

## 2. A simple cross-origin request

```js
async function loadProducts() {
  try {
    const response = await fetch("http://localhost:5000/api/products");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const products = await response.json();
    console.log(products);
  } catch (error) {
    // A CORS or network failure may appear here as a generic fetch error.
    console.error("Request could not be completed:", error.message);
  }
}

loadProducts();
```

The API server must explicitly allow the frontend origin. A successful HTTP response alone does not guarantee that browser JavaScript may read it.

## 3. Important response headers

| Header | Purpose |
|---|---|
| `Access-Control-Allow-Origin` | Origins allowed to read the response |
| `Access-Control-Allow-Methods` | HTTP methods allowed for the cross-origin request |
| `Access-Control-Allow-Headers` | Request headers allowed by the server |
| `Access-Control-Allow-Credentials` | Whether credentialed requests may be made |

For a public, non-credentialed API, a server might return:

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type
```

The allowed origin should be configured deliberately rather than copied blindly into production.

## 4. Preflight requests

For some cross-origin requests, the browser first sends an `OPTIONS` request. This is called a **preflight** request.

A preflight commonly occurs when a request uses methods such as `PUT` or `DELETE`, or uses non-safelisted request headers or content types.

The server's preflight response must allow the requested origin, method, and headers. The browser sends the actual request only if the preflight succeeds.

## 5. Credentials and common mistakes

- When using `fetch(url, { credentials: "include" })`, the server must explicitly allow credentials.
- Credentialed CORS responses cannot use `Access-Control-Allow-Origin: *`; they must specify an allowed origin.
- Do not use `mode: "no-cors"` as a fix. It produces an opaque response that JavaScript cannot read normally.
- Do not disable browser security to work around a server configuration problem.
- CORS does not stop non-browser clients such as curl from sending requests.

## 6. Debugging checklist

1. Read the exact origin shown in the browser console.
2. Inspect the API response headers in the Network panel.
3. If an `OPTIONS` request appears, inspect its status and response headers.
4. Confirm the server allows the required origin, method, and headers.
5. If cookies are needed, verify both the client credentials option and the server credential policy.
6. Keep authentication and authorization checks on the server.

## 7. Practice questions

1. What three values make up an origin?
2. Why can a request succeed in curl but fail in browser JavaScript?
3. What is a CORS preflight request?
4. Why can a credentialed CORS response not use `Access-Control-Allow-Origin: *`?
5. Why is `mode: "no-cors"` not a general solution to CORS errors?

**Key takeaway:** The API server controls which browser origins may read its cross-origin responses. Configure CORS on the server and keep authorization separate.
