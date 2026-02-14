let gameSeq=[];
let userSeq=[];

let colors=["yellow","red","blue","green"]

let started=false;
let level=0;
let h2=document.querySelector("h2");
let highSco=document.querySelector(".HighScore");
//highSco.innerText=`Higher Score : ${level}`;
let high=0;

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game started!!");
        started=true;
    }
    levelUp();
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },1000)
};

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash")
    },2500)
};

function checkSeq(idx){

    if(gameSeq[idx]==userSeq[idx]){
        if(gameSeq.length==userSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML=`Game over!!Your score is<b> ${level}</b> <br>  Press Any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        if(high<level){
            high=level;
            highSco.innerText=`High Score : ${high}`;
        }
        reset();
        
    }
}

function btnPress(){
    let btn=this;
    //console.log(this);
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);
    
    checkSeq(userSeq.length-1);
}

function levelUp(){
    level++;
    h2.innerText=`Level ${level}`;
    userSeq=[];

    let randIdx=Math.floor(Math.random()*4);
    let randColor=colors[randIdx];
    let randbtn=document.querySelector(`.${randColor}`);
    //console.log(randIdx);
    //console.log(randColor);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randbtn)

}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    level=0;
    userSeq=[];
    gameSeq=[];
}
