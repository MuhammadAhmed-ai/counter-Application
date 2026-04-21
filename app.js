let num = document.getElementById("num");
let counterNumber = 0

function plus(){
    ++counterNumber
    num.innerHTML = counterNumber
     console.log(counterNumber);
}

function minus(){
   if (counterNumber > 0){        //counter number 0 sai bara hoga tou minus hoga
    --counterNumber
    num.innerHTML = counterNumber;
   }  
}

function reset (){
    counterNumber = 0
    num.innerHTML = counterNumber;
}