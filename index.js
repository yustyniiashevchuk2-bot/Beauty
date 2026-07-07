let mainImg = document.querySelector(".main-img")
let spark1 = document.querySelector(".sparkle-1")
let spark2 = document.querySelector(".sparkle-2")
let spark3 = document.querySelector(".sparkle-3")
let themeToggle = document.querySelector(".theme-toggle")
console.log(themeToggle)

mainImg.addEventListener('mouseenter', () => {
    spark1.classList.add("rotate")
    spark2.classList.add("rotate-reverse")
    spark3.classList.add("rotate")
});
mainImg.addEventListener('mouseleave', () => {
    spark1.classList.remove("rotate")
    spark2.classList.remove("rotate-reverse")
    spark3.classList.remove("rotate")
});

themeToggle.addEventListener('click', () => {
    document.body.classList.add("blue-theme")
});