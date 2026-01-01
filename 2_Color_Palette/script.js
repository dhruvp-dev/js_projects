const generate_btn = document.getElementById('generate');

const c1 = document.getElementById('c-1');
const c2 = document.getElementById('c-2');
const c3 = document.getElementById('c-3');
const c4 = document.getElementById('c-4');
const c5 = document.getElementById('c-5');

const c1_hex = document.getElementById('c-1-hex');
const c2_hex = document.getElementById('c-2-hex');
const c3_hex = document.getElementById('c-3-hex');
const c4_hex = document.getElementById('c-4-hex');
const c5_hex = document.getElementById('c-5-hex');

const copy_btn = document.querySelectorAll('copy-btn')


generate_btn.addEventListener('click', generate_color);
// generate_btn.addEventListener('load', generate_color);
const colors = document.getElementsByClassName('color-box');
let color_boxes = Array.from(colors);
// console.log(color_boxes);

const copyButtons = document.querySelectorAll('.copy-btn');

copyButtons.forEach(btn => {
  btn.addEventListener('click', (event) => {
    const clickedBtn = event.currentTarget;

    const parentBox = clickedBtn.closest('.color-box');
    const ptag = parentBox.querySelector('p');

    const textToCopy = ptag.textContent;

    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        alert(`Copied: ${textToCopy}`);
      })
      .catch(err => {
        alert("Copy failed", err);
      });
  });
});


// function copy_2(){

    
// }


// const copying = document.getElementsByClassName('color-text').innerText;
// let text_copy = Array.from(copying);

// function copy(k){
//     text_copy.forEach((i)=>{
//         i.textContent = randomColor;
//     })
// }

function generate_color(){

  console.log("Im being touched");
  //  var audio2 = new audio('sound.mp3');
  // audio2.play();
    color_boxes.forEach(i=>{
    var randomColor = "#000000".replace(/0/g,function(){return (~~(Math.random()*16)).toString(16);});
    // console.log(randomColor);
    // i.textContent=randomColor;
   const ptag = i.querySelector('p');
   ptag.textContent = randomColor;
//    navigator.clipboard.writeText(ptag.textContent);
    i.style.background=`linear-gradient(
    to bottom,
    ${randomColor} 0%,
    ${randomColor} 70%,
    transparent 70%,
    transparent 100%`;
    });

    // return randomColor;
}


// function copying_text(){
//    color_boxes.
// }

// let test = generate_color();
// console.log(test);

// const color_box = document.getElementsByClassName('color-box')
// console.log(color_box);

