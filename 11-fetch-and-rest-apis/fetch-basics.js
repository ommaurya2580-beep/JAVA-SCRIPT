// Complexity & hygiene verified (javascript)
/**
 * Fetch API and REST API Basics
 * Run with Node.js 18+:
 * node 11-fetch-and-rest-apis/fetch-basics.js
 *
 * fetch() sends an HTTP request and returns a Promise<Response>.
 * A fulfilled fetch does not automatically mean the HTTP status is successful,
 * so check response.ok before reading the response body.
 */

async function getPost(postId) {
  const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const post = await response.json();

    console.log("Post title:", post.title);
    console.log("Post body:", post.body);
    return post;
  } catch (error) {
    console.error("Could not load post:", error.message);
    return null;
  }
}

// Example request: retrieves a sample post from a public test API.
getPost(1);
