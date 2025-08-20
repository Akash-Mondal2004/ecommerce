const bar = document.getElementById('bar');
const close = document.getElementById('close')
const nav = document.getElementById('navbar');
var crsr = document.querySelector("#cursor");
var crsrblur = document.querySelector("#cursorblur");

document.addEventListener("mousemove", function(dets){
    crsr.style.left = dets.x+30 + "px"
    crsr.style.top = dets.y + "px"

    crsrblur.style.left = dets.x - 250  + "px"
    crsrblur.style.top = dets.y - 250 + "px"
})




//First the nav bar is showing or not in the menu if its showing
//then by one click i will close it or else i will open it 
//so i will usew if else condition here to check

//if anyone clicks on the hamburger menu
if (bar) {
    bar.addEventListener('click', ()=>{
       nav.classList.add('active');
    })
}
//if anyone click on our close button
if (close) {
    close.addEventListener('click', ()=>{
        nav.classList.remove('active');
     })
}

pro-container.addEventListener('click', (event)=>{
    let positionCLick = event.target;
    if(positionCLick.classList.contains('cart')){
        alert('1');
    }
})



