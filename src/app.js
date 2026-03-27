// document.addEventListener('DOMContentLoaded', function() {
//     const deadpool = document.getElementById('deadpool');
    
//     // aqui inicia ao colocar o mouse no sticker
//     deadpool.addEventListener('mouseenter', ()=> {
//         deadpool.style.animationPlayState = 'running';
//     });
    
//     // aqui pausa ao tirar o mouse no sticker
//     deadpool.addEventListener('mouseleave', ()=> {
//         deadpool.style.animationPlayState = 'paused';
//     });
// });





const toggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

toggle.addEventListener("click", () => {
    navList.classList.toggle("active");
});









