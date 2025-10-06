try{
    // let num = "sd"
    let num=3
    if(isNaN(num)){
        throw "enter a valid num"
    }
    console.log("You entered: " + num);
}

catch(error){
    console.error("Error: " + error);
}

finally{
    console.log("Execution completed.");
    // This block always executes
}