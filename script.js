let hrs=document.getElementById("hours") 
let min=document.getElementById("minutes") 
let sec=document.getElementById("seconds")   

let a=setInterval( 
    ()=>{
        let currenttime=new Date()  
        console.log(currenttime);
        hrs.textContent=currenttime.getHours() 
        min.textContent=currenttime.getMinutes() 
        sec.textContent=currenttime.getSeconds()   
    },1000

) 
function stop(){
    clearInterval(a)
}
