const form = document.getElementById("myForm");


form.addEventListener("input", (event) => {
    console.log(event.target.name, "=", event.target.value);
});


form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const obj = {};

    formData.forEach((value, key) => {
        obj[key] = value;
    });

    console.log("Форма:", obj);
});
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
    const type = password.getAttribute("type") === "password" ? "text" : "password";
    password.setAttribute("type", type);

    // Меняем иконку
    togglePassword.textContent = type === "password" ? "👁️" : "🙈";
});