const slider = document.querySelector(".home__slider")
const slides = slider.querySelectorAll(".home__slide")
const dots = slider.querySelectorAll(".home__dot")

let current = 0
let timer

const showSlide = (index) => {
    current = index
    slides.forEach((slide, i) => slide.classList.toggle("home__slide--active", i === index))
    dots.forEach((dot, i) => dot.classList.toggle("home__dot--active", i === index))
}

const stopTimer = () => clearInterval(timer)

const startTimer = () => {
    stopTimer()
    timer = setInterval(() => showSlide((current + 1) % slides.length), 4000)
}

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        showSlide(i)
        startTimer()
    })
})

slider.addEventListener("mouseenter", stopTimer)
slider.addEventListener("mouseleave", startTimer)

startTimer()