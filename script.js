const input = document.querySelector("input");
const lists = document.querySelector(".lists");
const warn = document.querySelector(".warn");

let i = 0;
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  addFunc();
});

function addFunc() {
  const div = document.createElement("div");
  div.classList.add("list");

  div.innerHTML = `
  <h3>${input.value}</h3>
  <svg
  class="delete"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="lucide lucide-trash-icon lucide-trash"
  >
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
  `;
  if (input.value == "") {
    warn.classList.add("show");
  } else if (input.value.length >= 30) {
    warn.innerHTML = "Keep it short (Inside 30 Characters)";
    warn.classList.add("show");
  } else {
    lists.append (div);
  }

  input.value = "";

  const deleteBtn = div.querySelector(".delete");

  deleteBtn.addEventListener("click", () => {
    div.remove();
  });
  document.querySelector(".clr").addEventListener("click", () => {
    div.remove();
  });
}
