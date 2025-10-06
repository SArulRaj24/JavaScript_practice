function sum(a,b){
    return a+b
}
let g=sum(5,6) 
console.log(g)

//assign fun to variable

let fun=function(num){
    return num%2==0
}
console.log(fun(4))

//
let arr=[3,4,5,6,7]
let findsum=function(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i]

    }
    return sum
}

console.log(findsum(arr))

// arrow fun

let vol = (a,b,c) =>{
    return a*b*c
}

console.log(vol(3,4,5))

//
let sumOfArr=arr=>{
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i]

    }
    return sum
}
console.log(sumOfArr(arr))


//call back -- fun passed as input

function greetConsole(name){
    console.log("Hello"+name)
}

function greetHeading(name){
    console.log(greetConsole("welcome"))
}
function hlo(callback){
    callback("Ram")
}
 
//for each

arr=["al",'fd','ds']

arr.forEach(print)

function print(val){
    console.log(val)
}
console.clear()