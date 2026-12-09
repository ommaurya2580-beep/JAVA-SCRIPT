// [Cadence Suggestion] Add complexity & module hygiene header to 11-fetch-and-rest-apis/abort-controller.js
// Why: Documented module maintenance metadata without altering runtime behavior.
/**
 * Cancel a Fetch request with AbortController
 *
 * Run with Node.js 18+:
 * node 11-fetch-and-rest-apis/abort-controller.js
 *
 * AbortController lets you stop a request that is no longer needed.
 * Pass controller.signal to fetch(), then call controller.abort().
 */

async function getPostWithTimeout(postId, timeoutMs = 3000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`,
      { signal: controller.signal },
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const post = await response.json();
    console.log("Post title:", post.title);
    return post;
  } catch (error) {
    if (error.name === "AbortError") {
      console.error("Request was cancelled or timed out.");
    } else {
      console.error("Request failed:", error.message);
    }
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

// The timeout is intentionally short for demonstration.
// Increase timeoutMs if your connection is slow.
getPostWithTimeout(1, 3000);
