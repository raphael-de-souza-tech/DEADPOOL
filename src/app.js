
const toggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

toggle.addEventListener("click", () => {
    navList.classList.toggle("active");
});


const peido = new Audio('./src/mp3.mp3');
function fart(){
    peido.play();
}
