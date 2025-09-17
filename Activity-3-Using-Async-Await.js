// Activity 3: Using Async/Await

// Task 4: Write an async function that waits for a promise to resolve and then logs the resolved value

function asyncAwait(getData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(`Data is ${getData}`);
      resolve("success");
    }, 2000);
  });
}

async function myFun() {
  console.log("Ftaching Data 1");
  await asyncAwait(1);
  console.log("Ftaching Data 2");
  await asyncAwait(2);
  console.log("Ftaching Data 3");
  await asyncAwait(3);
}
myFun();

// Task 5: Write an async function that handles a rejected promise using try-catch and logs the error message.

async function myFun() {
  try {
     let resault = await Promise.reject("something went Wrong")
 console.log(resault);
  } catch (error) {
    console.log(error);
  }
}
myFun()

