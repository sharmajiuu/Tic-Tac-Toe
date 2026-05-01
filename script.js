let elements = document.querySelectorAll(".game_element");
let reset_btn = document.querySelector("#reset-btn");
let winContainer = document.querySelector(".winner");
let newBtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");
let turn = true;
const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const resetBtn = () =>{
    turn = true;
    enabledBoxes();
    winContainer.classList.add("hide");
};
elements.forEach ((elements) =>{
    elements.addEventListener("click", ()=>{
        if (turn){// player O
            elements.innerText = "O";
            turn = false;
        } else{ // player X
            elements.innerText = "X";
            turn = true;
        };
        elements.disabled = true;
        winCkeck();
    });
});
const disabledBoxes = () =>{
    for(let element of elements){
        element.disabled = true;
    };
    
};
const enabledBoxes = () =>{
    for(let element of elements){
        element.disabled = false;
         element.innerText = "";
    };
};
const showWinner = (winner) => {
    msg.innerText = `Conguralation, Winner is ${winner}`;
    winContainer.classList.remove("hide");
    disabledBoxes();
};
const winCkeck = ()=>{
    for(pattern of winPattern){
        let pos1Val = elements[pattern[0]].innerText;
        let pos2Val = elements[pattern[1]].innerText;
        let pos3Val = elements[pattern[2]].innerText;
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
            };
        };
    };
};
reset_btn.addEventListener("click", resetBtn);
newBtn.addEventListener("click", resetBtn);