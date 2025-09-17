

// API  __ application programmming interface
// using async/Await


const url = "https://pokeapi.co/api/v2/pokemon/ditto"

async function fatchData() {
  const responce = await fetch(url)
  const data = await responce.json()
}
fatchData()

// const url = "https://pokeapi.co/api/v2/pokemon/ditto"
// using promiseChainig

function fatchData() {
  fetch(url).then((responce) => {
    return responce.json()
  }).then((data) =>{
    console.log(data.name);
  }).catch((err) => {
    console.log(`some Error occuring an API ${err}`);
  })
}
fatchData()





