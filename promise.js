let book=new Promise((resolve,reject)=>{
    let isbook=true
    if(isbook){
        resolve(850)
    }
    else{
        reject()
    }
}) 

// Handling the promise for resolve
book.then(success)

// book.then(()=>{
//     console.log("success promise")
// })


// Handling the promise for reject
.catch(failure)



function success(amt){
    console.log("Promise resolved successfully")
    console.log(`the price of the book is ${amt}`)
}

function failure(){
    console.log("Promise rejected")
}


// Promise.all example

let user1=new Promise((resolve,reject)=>{
    let reached=true
    if(reached){
        setTimeout(resolve,2000,"user 1 reached") //timedelay,msg parameter
    }
    else{
        reject("1 not reached")
    }
})

let user2=new Promise((resolve,reject)=>{
    let reached=true
    if(reached){
        setTimeout(resolve,3000," user 2 reached") //timedelay,msg parameter
    }
    else{
        reject("2 not reached")
    }
})

let user3=new Promise((resolve,reject)=>{
    let reached=false
    if(reached){
        setTimeout(resolve,4000," user 3 reached") //timedelay,msg parameter
    }
    else{
        reject("3 not reached")
    }
})

Promise.all([user1,user2,user3])
.then((msg)=>{
    // console.log("All users reached successfully")
    console.log(msg)
})
.catch((msg)=>{
    console.log(msg)
})

//promise.allsettled example
Promise.allSettled([user1,user2,user3])
.then((msg)=>{
    // console.log("All users reached successfully")
    console.log(msg)
})
.catch((msg)=>{
    console.log(msg)
})



//promise.any   example
Promise.any([user1,user2,user3])
.then((msg)=>{
    // console.log("All users reached successfully")
    console.log(msg)
})
.catch((msg)=>{
    console.log(msg)
})