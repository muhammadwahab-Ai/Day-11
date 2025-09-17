// Activity 4: Fetching Data from an API

// Task 6: Use the fetch API to get data from a public API and log the response data to the console using promises.

fetch("https://pokeapi.co/api/v2/pokemon/charizard")
   .then(responce => responce.json())
   .then(data => console.log(data))
   .catch(error =>console.log(error.message))

// Task 7: Use the fetch API to get data from a public API and log the response data to the console using async/await.

async function FatchData() {
  try {
    const responce = await fetch("https://pokeapi.co/api/v2/pokemon/charizard");
    const data = await responce.json();
    console.log(data);
  } catch (error) {
    console.log(`Some Error an API ${error}`);
  }
}
FatchData()




