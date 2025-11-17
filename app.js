const btnhamburger = document.querySelector('.hamburger');
const menuPanel = document.querySelector('.menu-panel');
const menuLinks = document.querySelectorAll('.menu-panel a');
const frameImage = document.querySelector('#frame');
const images = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg'];

let currentImageIndex = 0;

frameImage.addEventListener('click', () => {
    currentImageIndex++;

    if (currentImageIndex >= 5) {
        currentImageIndex = 0;
    }

    frameImage.src = 'images/' + images[currentImageIndex];
    console.log(currentImageIndex);
});


btnhamburger.addEventListener('click', ()=> {
    menuPanel.classList.toggle('active');
})

document.addEventListener('click', (event)=> {
    if(!menuPanel.contains(event.target) && !btnhamburger.contains(event.target)) {
        menuPanel.classList.remove('active');
    }
})

menuLinks.forEach((link)=>{
    link.addEventListener('click', ()=>{
        menuPanel.classList.remove('active');
    })

})