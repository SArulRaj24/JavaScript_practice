function convert(){
    let cm=Number(document.getElementById("input").value)
    let inc=cm/2.54
    let res=document.getElementById("result")
    // res.innerHTML=inc.toFixed(2)
    res.innerHTML=inc
}

