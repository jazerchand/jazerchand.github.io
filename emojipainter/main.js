let emojiSet = [
    '🪩',
    '🐞',
    '🥬',
    '🔮',
    '🕺',
    '🪻',
    '🌬️',
    '🪂 ',
    '🎐',
    '🐦‍🔥',
    '🌀',
    '🦦',
    '🤸‍♂️',
    '🐦‍⬛',
    '🥳',
    '🦩'
];

var paintFlag = 0;

let brushSize = 42;

let paintPickerStack = document.getElementById("pickArea");
populateEmojis();
stateReader();

function stateReader(){
    let emojiMenu = document.getElementsByClassName('emoji');
    // console.dir(emojiMenu);
    for (let i = 0; i < emojiMenu.length; i++) {
        emojiMenu[i].addEventListener("mousedown", function(e){
            // console.dir(emojiMenu[i]);
            for (let j = 0; j < emojiMenu.length; j++) {
                if(emojiMenu[j].classList.contains('emoji_selected')){
                    emojiMenu[j].classList.remove('emoji_selected');
                }
            }
            emojiMenu[i].classList.add('emoji_selected');
            setEmoji(emojiMenu[i].innerHTML);
            paintFlag = 1;
        });
        
    }
}

function populateEmojis(){
    for (let i = 0; i < emojiSet.length; i++) {
        var emoji = emojiSet[i];
        console.log(emoji);
        paintPickerStack.insertAdjacentHTML("beforeend","<div class='emoji'>"+emoji+"</div>");
    }
}

let topL;

function setup() {
  let canvasParent = document.getElementById("canvasArea");
  let canvas = createCanvas(canvasParent.clientWidth, canvasParent.clientHeight);
  topL = createGraphics(canvasParent.clientWidth, canvasParent.clientHeight);

  canvas.parent(canvasParent);
}

var currentBrush = '*select an emoji to begin*';

function setEmoji(emoji){
    currentBrush = emoji;
}

function draw() {
    background(12,12,12);
    if(!paintFlag){
        textSize(28);
        fill(255);
        text(currentBrush,mouseX,mouseY);
    }else{
        textSize(36);
        text(currentBrush,mouseX,mouseY);
        if(mouseIsPressed){
            topL.textSize(36);
            topL.text(currentBrush,mouseX,mouseY);
        }
    }
    image(topL,0,0);
}
