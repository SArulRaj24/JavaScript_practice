// let dateTime=new Date()
// console.log(dateTime) 
// dateTime.getTime()   //to display the time

let ampm=document.getElementById("ampm")
function displayTime(){
    let DateTime=new Date()
    let hrs=DateTime.getHours()
    let min=DateTime.getMinutes()
    let sec=DateTime.getSeconds()
     if(hrs>12){
        hrs-=12
        // document.getElementById("ampm").innerHTML="PM"
        ampm.innerHTML='PM'
     }
     else{
        ampm.innerHTML="AM"
     }
    document.getElementById("hours").innerHTML=addzero(hrs)
    document.getElementById("min").innerHTML=addzero(min)
    document.getElementById("sec").innerHTML=addzero(sec)
    // document.getElementById("ampm").innerHTML="AM"

    function addzero(num){
        if (num<10){
            return "0"+num
        }
        else{
            return num
        }
    }
}
setInterval(displayTime,500)