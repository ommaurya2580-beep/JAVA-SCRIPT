# HTTP Status Codes

HTTP status codes are three-digit numbers returned by a server to describe the result of a request.

## 1. Status code groups

| Range | Meaning | Common examples |
|---|---|---|
| 1xx | Informational | 100 Continue |
| 2xx | Request succeeded | 200 OK, 201 Created, 204 No Content |
| 3xx | Redirection | 301 Moved Permanently, 304 Not Modified |
| 4xx | Client-side request issue | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests |
| 5xx | Server-side failure | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable |

## 2. Check a status with Fetch

```js
async function loadUser(userId) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );

  if (response.status === 404) {
    console.log("User was not found.");
    return null;
  }

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

loadUser(1)
  .then((user) => console.log(user.name))
  .catch((error) => console.error(error.message));
```

**Important:** Fetch usually resolves even when the server returns a 4xx or 5xx response. Check `response.ok` or `response.status`; a rejected promise generally indicates a network-level failure or an abort.

## 3. Quick interview notes

- **401 Unauthorized:** Authentication is missing or invalid.
- **403 Forbidden:** The server understood the request but refuses access.
- **404 Not Found:** The requested resource was not found.
- **409 Conflict:** The request conflicts with the current resource state.
- **429 Too Many Requests:** The client sent requests too frequently.
- **500 Internal Server Error:** The server encountered an unexpected condition.

## 4. Practice

1. Which status code is commonly returned after successfully creating a resource?
2. What is the difference between 401 and 403?
3. Why should Fetch code check `response.ok`?
4. Which status code indicates rate limiting?
5. Should a 404 response normally be handled as a network rejection by Fetch?

**Try answering these without looking at the table, then verify your answers above.**
