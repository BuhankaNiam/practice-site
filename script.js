window.addEventListener("load", () => {
    const result = confirm("Вы человек? Подтвердите, чтобы продолжить");

    if (!result) {
        alert("Доступ ограничен 🚫");
    }
});
// Проверка формы
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Сообщение отправлено!");
});
// Бургер меню для адаптива
const burger = document.getElementById("burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});
//Плавный скрол
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
});