const themeToggle = document.querySelector(".checkbox");

if (!(themeToggle instanceof HTMLInputElement)) {
  throw new Error("The theme toggle checkbox was not found.");
}

themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("light-theme", themeToggle.checked);
});