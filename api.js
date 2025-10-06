fetch('https://official-joke-api.appspot.com/random_ten')
.then((res)=> res.json())
.then((data)=>console.log(data[0].setup,data[0].punchline))

.catch((err)=>console.log(err));
// This code fetches a random joke from the Official Joke API and logs the setup and punchline to the console.


//post request to the API
fetch('https://official-joke-api.appspot.com/jokes/ten', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        setup: "Why did the chicken cross the road?",
        punchline: "To get to the other side!"
    })
})