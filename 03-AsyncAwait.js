function asyncMethod(getData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`Data = ${getData}`);
            resolve("success")
        }, 2000);
    })
}


async function myFun() {
    await asyncMethod(1);
    await asyncMethod(2);
}

myFun()