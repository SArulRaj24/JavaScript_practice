setTimeout(()=>{
    console.log("asynchronous code executed at level 1");
},400)
setTimeout(()=>{
    console.log("asynchronous code executed at level 2");
},300) 


function sync(){
    console.log("synchronous code executed");
    console.log("step 1") 
    console.log("step 2") 
    console.log("step 3") 
}
sync()


setInterval(()=>{
    console.log("printed at even interval of 2 sec until we terminate")
},2000)