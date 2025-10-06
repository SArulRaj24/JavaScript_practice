// let pass=true
// if(true){
//     console.log("Hello")
// }
// else{
//     console.log("Incorrect")
// }


const btn=document.querySelector("button")
btn.addEventListener("click",displayStats)

let result=document.createElement('div')
    result.id="res"
    document.getElementById("dropdown").appendChild(result)


function displayStats(){
    // console.log("Button clicked")
    const input=document.getElementById("drop")
    const city=input.options[input.selectedIndex].value
    console.log(city)

    let pop=0,lit=0,lan='';
    // console.log(txt)
    
    
    switch(city){
        case 'Bengaluru':
            pop=1522
            lit=46
            lang="kannada"
            break;
            
            case 'chennai':
                pop=19202
                lit=90
                lang='tamil'
                break;
                
                case 'kerala':
                    pop=4578
                    lit=14
                    lang='malayalam'
                    break;
                }
    let txt=`The selected city is ${city} population is ${pop} lit is ${lit} and lang is ${lan}`

    
    document.getElementById("res").innerHTML=txt
}