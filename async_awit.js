//always use async/await with functions that return promises
// async function fn(){
//     return 'hello'
// }

// console.log(fn());

// fn().then((result) => {
//     console.log(result);
// })
// .catch((error) => {
//     console.error("Error: " + error);
// })

let user1=new Promise((resolve,reject)=>{
    let reached=true
    if(reached)
        setTimeout(resolve, 2000, 'User 1 reached');    
    
    else
        reject( 'User 1 did not reach');  
})

// async function getUser1() {
//     console.log("Waiting for user 1 to reach...");
//     // await user1; // This will pause execution until the promise is resolved or rejected
//     res=await user1
//     console.log(res);
// }

async function getUser1() {
    try{
        console.log("Waiting for user 1 to reach...");
        // await user1; // This will pause execution until the promise is resolved or rejected
        res=await user1
        console.log(res);
    }
    catch(err){
        console.log(err)
    }
}

getUser1()

