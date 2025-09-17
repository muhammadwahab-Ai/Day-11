// Activity 5: Concurrent Promises

// Task 8: Use Promise.all to wait for multiple promises to resolve and then log all their values.


function promise1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("promise 2");
    }, 2000);
  });
}



function promise2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("promise 2");
    }, 2000);
  });
}
function promise3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("promise 3");
    }, 3000);
  });
}

// promise1().then((res) => {
//   console.log(res);
//     return promise2()
//   }).then((res) => {
//     console.log(res);
// });


Promise.all([promise1, promise2, promise3])
.then((value) => console.log(value))
.catch((err) => console.log(err.message))

