console.log("Hola!")


let cursor = document.getElementById("fish1");
let water = document.getElementById("water");


window.addEventListener("mousemove", function(e){
    updateCursor(e.clientX, e.clientY);
})

moveWater();

function updateCursor(x,y){
    cursor.style.left = x-56+"px";
    cursor.style.top = y-24+"px";
    var xFrame = (Math.floor(x/25) % 4)+1;
    cursor.style.backgroundImage = "url(assets/fish"+xFrame+".png)";
}

function moveWater(){
    for (let i = 0; i < 594; i++) {
        var dice = Math.random();
        if(dice<.918){
            water.insertAdjacentHTML("beforeend", "<span>~</span>");
        }
        else{
            water.insertAdjacentHTML("beforeend", "<span>*</span>");
        }
    }

    var spans = water.children;
    let phase = 0;

    let sineAnim = setInterval(function(){
        phase += 0.3;
        for (let i = 0; i < spans.length; i++) {
            spans[i].style.display = "inline-block";
            var dice = Math.random();
            if(dice<.814){
                spans[i].style.transform = "translateY("+Math.sin(phase + i * 0.355) * 6+"px)";
            }
        }
    }, 53);
}