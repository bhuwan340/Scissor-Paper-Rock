let userscore = 0;
let compscore = 0;
const choices = document.querySelectorAll(".choice");
const msg=document.querySelector(".msg");
const userscorepara=document.querySelector("#userscore");
const compscorepara=document.querySelector("#compscore");

const genCompChoice = () => {
 const options=["scissor","paper","rock"]; 
 const randIdx=Math.floor(Math.random()*3);
 return options[randIdx];
}

const drawGame=()=>{
msg.innerText="Game Draw! Try agian.";
msg.style.backgroundColor="#081b31";
}

const showWinner=(userWin,userchoice,compchoice)=>{
if(userWin){
        userscore++;
    userscorepara.innerText=userscore;
    msg.innerText=`You win.your ${userchoice} beats ${compchoice} `;
    msg.style.backgroundColor="green";
}
else{
    compscore++;
    compscorepara.innerText=compscore;
    msg.innerText=`You Lost. ${compchoice} beats your ${userchoice}`;
    msg.style.backgroundColor="red"; 
}
}
const playGame = (userchoice) => {
    console.log("user choice=", userchoice);
    //Generate Random choices
    const compchoice=genCompChoice();
    console.log("CompChoice=",compchoice);
    if(compchoice===userchoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userchoice==="rock"){
            //scissor,paper
            userWin=compchoice==="paper"?false:true;
        }
        else if(userchoice==="paper"){
            //rock,scissor
            userWin=compchoice==="scissor"?false:true;
        }
        else{
            //scissor,paper
            userWin=compchoice==="rock"?false:true;
        }
        showWinner(userWin,userchoice,compchoice);
    }
}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        console.log(userchoice);
        playGame(userchoice);
    });
});