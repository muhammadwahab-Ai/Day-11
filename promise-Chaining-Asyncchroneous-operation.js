// What is Promise Chaining?
// Promise Chaining is the process of executing a sequence of asynchronous tasks, one after another, using Promises. Each .then() method in the chain runs after the previous one has been fulfilled.

// Why Use Promise Chaining?
// It allows you to write clean, readable code for handling multiple asynchronous operations in a specific order. Each .then() can return a value that is passed to the next .then() in the chain, allowing you to handle tasks step-by-step.

// Example: Chaining Multiple Promises

new Promise((resolve, reject) => {
  setTimeout(() => resolve(1), 1000); // Initial async task resolves with 1
})
  .then((result) => {
    console.log(result); // Logs: 1
    return result * 2;   // Returns 2 to the next .then()
  })
  .then((result) => {
    console.log(result); // Logs: 2
    return result * 3;   // Returns 6 to the next .then()
  })
  .then((result) => {
    console.log(result); // Logs: 6
    return result * 4;   // Returns 24 to the next .then()
  });
// In this example:

// The Promise starts by resolving with 1 after 1 second.
// Each subsequent .then() receives the result from the previous one, doubles or triples it, and passes it to the next .then().
// The result is logged step-by-step: 1, 2, 6.
// Error Handling in Chaining
// You can catch any error in the Promise chain using .catch(). If any .then() fails, the chain stops, and the error is passed to the .catch() block.

// new Promise((resolve, reject) => {
//   setTimeout(() => resolve(1), 1000);
// })
//   .then((result) => {
//     console.log(result); // Logs: 1
//     return result * 2;
//   })
//   .then((result) => {
//     throw new Error("Oops, something went wrong!");
//   })
//   .catch((error) => {
//     console.error("Caught error:", error.message); // Catches the error
//   });
// Key Benefits of Promises
// Avoids Callback Hell: Promises simplify managing multiple async operations, which otherwise leads to deeply nested callbacks (also known as callback hell).
// Error Handling: You can handle all errors in a chain with a single .catch() at the end.
// Sequential Execution: Promise chaining ensures that asynchronous tasks are executed in order, making code easier to reason about.
// Conclusion
// Promises are a powerful tool in JavaScript for handling asynchronous tasks. With Promise Chaining, you can manage multiple async operations in a clean, readable, and sequential manner. By understanding how to create and consume Promises, and chaining them together, you’ll be well on your way to mastering asynchronous programming in JavaScript!