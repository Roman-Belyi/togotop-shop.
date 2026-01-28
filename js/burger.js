const burger = document.querySelector('.burger');
const menu = document.querySelector('.mobile--menu');
const cross = document.querySelector('.cross');

 burger.addEventListener('click',()=>{
    burger.classList.add('active');
    menu.classList.add('active');
 })

 cross.addEventListener('click',()=>{
    burger.classList.remove('active');
    menu.classList.remove('active');
 })