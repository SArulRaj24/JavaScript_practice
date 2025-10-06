//used to split the array elements into individual elements
const arr=['welcome','jon']
// Using spread operator to create a new array
const arr2=[...arr]
arr2.push("good")
console.log(arr2); // Output: ['welcome', 'jon']



//rest operator
//used to pass n arguments to a function
const toArray=(...args)=>{
    return args;
}

console.log(toArray(1,4,5,6,6));
 

//destructuring

const person={name:'dell',model:2022}

const {name,model}=person

console.log({name,model});
