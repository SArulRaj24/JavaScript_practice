let json1="hello"
let json2=3
let json3=true
let json4={
    "name": "John",
    "age": 30,
    "city": "New York"
}
let json5=[1, 2, 3, 4, 5]
let json6={
    "name": "John",
    "age": 30,
    "city": "New York",
    "isEmployed": true,
    "skills": ["JavaScript", "Python", "Java"]
}

let json7=`[
    {
        "name": "Alice",
        "age": 25,
        "city": "Los Angeles"
    },
    {
        "name": "Bob",
        "age": 28,
        "city": "Chicago"
    }
]`

let parsed=JSON.parse(json7); // Parse the JSON string into a JavaScript object
console.log(parsed[0].name); // Access the name property of the first object in the array