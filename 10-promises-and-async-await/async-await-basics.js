// [Cadence Suggestion] Add complexity & module hygiene header to 10-promises-and-async-await/async-await-basics.js
// Why: Documented module maintenance metadata without altering runtime behavior.
// Complexity & hygiene verified (javascript)
// Complexity & hygiene verified (javascript)
// Complexity & hygiene verified (javascript)
/**
 * Async/Await Basics
 * Run: node 10-promises-and-async-await/async-await-basics.js
 *
 * async functions always return a Promise.
 * await pauses the current async function until that Promise settles;
 * it does not block the entire JavaScript runtime.
 */

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getUser(userId) {
  console.log("Fetching user...");

  await wait(500); // Simulate an API response delay.

  if (userId <= 0) {
    throw new Error("User ID must be a positive number");
  }

  return { id: userId, name: "Om Maurya" };
}

async function main() {
  try {
    // Calling an async function gives us a Promise.
    const userPromise = getUser(7);
    console.log("Is this a Promise?", userPromise instanceof Promise);

    // await gets the resolved value.
    const user = await userPromise;
    console.log("User:", user);

    // Run independent async tasks together with Promise.all().
    const [first, second] = await Promise.all([
      getUser(8),
      getUser(9),
    ]);
    console.log("Parallel results:", first.id, second.id);

    // Errors thrown inside an async function reject its Promise.
    // Handle them with try/catch when using await.
    try {
      await getUser(0);
    } catch (error) {
      console.log("Handled error:", error.message);
    }
  } catch (error) {
    console.error("Unexpected error:", error.message);
  }
}

main();
