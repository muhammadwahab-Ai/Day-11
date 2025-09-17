// Activity 2: Chaining Promises

// Task 3: Create a sequence of promises that simulate fetching data from a server. Chain the promises to log messages in a specific order.

function promiseChaning1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("promise One");
      resolve("success");
    }, 2000);
  });
}

function promiseChaning2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("promise Two");
      resolve("success");
    }, 2000);
  });
}

function promiseChaning3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("promise Three");
      resolve("success");
    }, 2000);
  });
}

// this is a promise chaining
promiseChaning1()
  .then((res) => {
    console.log(res);
    console.log("Fatching Data 2....");
    return promiseChaning2();
  })
  .then((res) => {
    console.log(res);
    console.log("Fatching Data 3....");
    return promiseChaning3();
  })
  .then((res) => {
    console.log(res);
  });
