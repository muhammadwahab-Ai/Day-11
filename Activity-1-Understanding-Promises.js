// sample Promise

// Task 1: Create a promise that resolves with a message after a 2-second timeout and log the message to the console.

function promiseChaining() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Massage is Displayed ofter 2 Minutes");
    }, 2000);
  });
}
promiseChaining().then((res) => {
  console.log(res);
});

// Task 2: Create a promise that rejects with an error message after a 2-second timeout and handle the error using .catch().

function promiseReject() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error("Reject after 2 seconds"));
    }, 2000);
  });
}
promiseReject().catch((error) => console.log(error.message));
