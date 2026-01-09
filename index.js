var buttons = document.querySelectorAll(".set button");

for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", handleClick);
}

function handleClick() {
     var btnValue=this.innerHTML;
     makeSound(btnValue);
     flash(btnValue);
}
document.addEventListener("keypress",function(event){
    var btnVal=event.key;
    makeSound(btnVal); 
    flash(btnVal); 
});

function makeSound(key){
     switch(key){
        case "w":
              var mySound=new Audio("sounds/tom-1.mp3");
            mySound.play();
        break;    

        case "a":
             var mySound=new Audio("sounds/tom-2.mp3");
            mySound.play();
        break;   

        case "s":
             var mySound=new Audio("sounds/tom-3.mp3");
            mySound.play();
        break;   

        case "d":
             var mySound=new Audio("sounds/tom-4.mp3");
            mySound.play();
        break;   

        case "j":
            var mySound=new Audio("sounds/snare.mp3");
            mySound.play();
        break;   

        case "k":
            var mySound=new Audio("sounds/crash.mp3");
            mySound.play();
        break;   

        case "l":
            var mySound=new Audio("sounds/kick-bass.mp3");
            mySound.play();
        break;   
        default:
            alert("Oops! not the right one.");
     }
}

function flash(key){
    var activeButton=document.querySelector("."+key);
    activeButton.classList.add("pressed");
    setTimeout(function(){
        activeButton.classList.remove("pressed");
    },100);

}
