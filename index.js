let mainImg = document.querySelector(".main-img")
let spark1 = document.querySelector(".decor-sparkle")
console.log(mainImg,spark1)
mainImg.addEventListener('mouseenter', () => {
   spark1.classList.add("rotate")
});
mainImg.addEventListener('mouseleave', () => {
    spark1.classList.remove("rotate")
});