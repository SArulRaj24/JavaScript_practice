//nested function

function outer(name){
    let val="Bread" 
    function inner(){
        let inval="omlette"
        console.log("outer",val)
        console.log('inner',inval)
        console.log("Hello",name);
    }
    inner()
}

outer("ravi")

///

function prod(x){
    return function(y){
        return x*y
    }
}

let valx=prod(5)
console.log(valx(4))