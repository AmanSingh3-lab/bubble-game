function makeBubble(){
    let storeBubble = '';
    hero.innerHTML = "";
    
    for(let i=1; i<=192; i++){
        const div =      document.createElement('div');
        const randomNumber = Math.floor(Math.random()*10 +1)
        div.classList.add("bubble");
        div.textContent = randomNumber;

        hero.appendChild(div);

        
    }
    
}

const hero =    document.querySelector(".secondHero");

makeBubble();

let timer = 60;
runTimer();


function runTimer(){

    let TimerId = setInterval(()=>{

        if(timer > 0){
            timer --;
            document.querySelector("#timeStamp").textContent = timer;
        }else{
            clearInterval(TimerId);
            hero.innerHTML = "";
        }
    },1000)

}

let hitrandom = 0
function hit(){
  hitrandom = Math.floor(Math.random()*10 +1)
        const number = document.querySelector("#hitNumber");
        number.textContent = hitrandom;
    makeBubble();
}
hit();

let score = 0;

function increaseScore(){
    const Totalscore = document.querySelector("#score")
 
    score += 10;

    Totalscore.textContent = score;


}

// increaseScore();

hero.addEventListener("click",(details)=>{
   
    const targetNumber =Number( details.target.textContent)

    if(targetNumber === hitrandom){
        increaseScore();
        
        hit();
        makeBubble();
    
    }

})