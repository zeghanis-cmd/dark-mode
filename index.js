const button = document.querySelector("button");
const emoji = document.querySelector(".container span");

button.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    emoji.textContent = "🌙";
  } else {
    emoji.textContent = "☀️";
  }
});
