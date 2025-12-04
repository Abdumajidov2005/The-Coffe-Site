const signUp_btn = document.querySelector("#signUp_btn");
const modal = document.querySelector(".modal");
const exit = document.querySelector(".exit");

signUp_btn.addEventListener("click", () => {
  modal.classList.add("active");
});

exit.addEventListener("click", () => {
  modal.classList.remove("active");
});
