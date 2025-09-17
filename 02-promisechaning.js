// promiseChaning

function promiseChaning1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Data 1");
      resolve("success")
    }, 2000);
  });
}



function promiseChaning2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Data 2");
      resolve("success")
    }, 2000);
  });
}

promiseChaning1().then((res) => {
  console.log(res);
  console.log("Fatching Data 2");
  promiseChaning2().then((res) => {
    console.log(res);
  })
})





