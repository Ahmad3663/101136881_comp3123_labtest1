
// callbacks.js

// Promise that resolves after 500ms
const resolvedPromise = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Resolved: This promise was successfully completed after 500ms");
    }, 500);
  });
};

// Promise that rejects after 500ms
const rejectedPromise = () => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("Rejected: This promise failed after 500ms"));
    }, 500);
  });
};

// Call resolvedPromise
resolvedPromise()
  .then((message) => {
    console.log("resolvedPromise ->", message);
  })
  .catch((err) => {
    console.error("resolvedPromise Error ->", err.message);
  });

// Call rejectedPromise
rejectedPromise()
  .then((message) => {
    console.log("rejectedPromise ->", message);
  })
  .catch((err) => {
    console.error("rejectedPromise Error ->", err.message);
  });

// Export for testing if needed
module.exports = { resolvedPromise, rejectedPromise };