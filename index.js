let demo = document.getElementById("demo");
let btn = document.getElementById("btn");
let count = 0;
function handleClick(){
    count++;
    if (count === 1){
        demo.innerHTML = '<img src="image/flower.jpg" width=474" height="316">';

    }
    else if (count === 2){
         demo.innerHTML = '<img src="image/flower1.jpg" width=474" height="316">';
    }
    else if (count === 3){
         demo.innerHTML = '<img src="image/flower2.jpg" width=474" height="316">';
    }
    else{
        count = 0
        demo.innerHTML ="";
    }
}
btn.addEventListener("click", handleClick)