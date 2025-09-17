// callbackHall

function callBackHall(getData, getNextData) {
  setTimeout(() => {
    console.log(`Data = ${getData}`);
    if (getNextData) {
      getNextData();
    }
  }, 2000);
}

callBackHall(1, () => {
  callBackHall(2, () => {
    callBackHall(3);
  });
});
