const words = [
    "apple",
    "brave",
    "chair",
    "dream",
    "extra",
    "faith",
    "ghost",
    "happy",
    "image",
    "jolly",
    "knife",
    "light",
    "mouth",
    "night",
    "ocean",
    "piano",
    "queen",
    "river",
    "smile",
    "table",
    "urban",
    "value",
    "whale",
    "xenon",
    "youth",
    "zebra",
    "above",
    "below",
    "crisp",
    "dirty"
];

const inputform = document.getElementById("input-form");
const inp = document.querySelectorAll("input");
const first = document.querySelectorAll("input");
const toastMessage = document.getElementById("toast-message");

let idx=0;
let cursor=0;

let result;

window.onload = function() {
    if (first[0]) {
        first[0].focus();
    }

    result = words[Math.floor(Math.random() * words.length)];
    console.log(result);
}

function showToast(message) {
    toastMessage.querySelector("p").innerText = message;

    toastMessage.classList.remove("hidden");
    toastMessage.classList.add("show");

    setTimeout(() => {
        toastMessage.classList.remove("show");
        toastMessage.classList.add("hidden");
    }, 2000);
}

function setColor(event){
    event.preventDefault();
    let flag=true;
    
    for(i=idx;i<idx+5;i++){
        if(inp[i].value=="")flag=false;
    }
    if(flag==false)showToast("fill the blank!!");
    else{
        for(i=0;i<5;i++){
            if(inp[idx+i].value==result[i]){
                inp[idx+i].classList.add("green");
            }
            else if(result.includes(inp[idx+i].value)){
                inp[idx+i].classList.add("yellow");
            }
            else{
                inp[idx+i].classList.add("gray");
            }
        }
        idx+=5;
        inp[++cursor].focus();
    }
}

document.addEventListener("keydown",function(event){
    if(event.key=="Enter"){
        setColor(event);
    }
    else if(event.key=="Backspace"&&cursor >= idx){
        inp[cursor--].focus();
    }
    else{
        if(event.key.length === 1 && event.key.match(/[a-z]/i)){
            if(inp[cursor].value!="" && cursor < idx + 4){
                inp[++cursor].focus();
            }
        }
    }
})

document.addEventListener("click",function(event){
    inp[cursor].focus();
})