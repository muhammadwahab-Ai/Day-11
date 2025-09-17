// What is a Promise?
// A Promise in JavaScript is like a “promise” you make to do something in the future. It is an object that represents the eventual completion (or failure) of an asynchronous task and its resulting value. Simply put, a Promise acts as a placeholder for a value that isn’t available yet but will be in the future.

// Promise States
// Promises can exist in one of three states:

// Pending: The initial state of a Promise, where it’s still waiting for the async task to complete.
// Fulfilled: The state where the Promise successfully completes, and the resulting value is available.
// Rejected: The state where the Promise fails, and an error is returned instead of the expected value.
// How Does a Promise Work?
// A Promise is created using the Promise constructor, which takes two parameters: resolve and reject—both are functions.

// If the async operation is successful, you call the resolve function to fulfill the promise.
// If something goes wrong, you call the reject function to indicate that the promise was rejected due to an error.
// You can handle the result of a Promise using .then() for success and .catch() for error handling.

// Example: Creating and Consuming a Promise

const fetchData = new Promise((resolve, reject) => {
  // Simulate an asynchronous task like fetching data from a server
  setTimeout(() => {
    const data = "Some data from the server";

    // Simulate success and resolve the promise
    resolve(data);

    // You can also simulate an error by rejecting the promise
    // reject(new Error("Failed to fetch data"));
  }, 1000);
});

// Consuming the Promise
fetchData
  .then((data) => {
    console.log("Data fetched:", data);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });
// The resolve(data) will return the successful data when the Promise is fulfilled.
// If something goes wrong, reject(error) will throw an error that can be handled with .catch().