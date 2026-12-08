/**
 * Common HTTP methods used by REST APIs
 *
 * GET    - read a resource
 * POST   - create a resource
 * PUT    - replace a resource
 * PATCH  - partially update a resource
 * DELETE - remove a resource
 *
 * This file only demonstrates request options; it does not send requests.
 */

const examples = {
  get: {
    method: "GET",
  },
  create: {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Learn REST", completed: false }),
  },
  replace: {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Learn REST", completed: true }),
  },
  partialUpdate: {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: true }),
  },
  remove: {
    method: "DELETE",
  },
};

console.log(examples);
