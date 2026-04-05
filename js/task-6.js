function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const input = document.querySelector("#controls input");
const createBtn = document.querySelector("[data-create]");
const destroyBtn = document.querySelector("[data-destroy]");
const boxesDiv = document.querySelector("#boxes");

function createBoxes(amount) {
  boxesDiv.innerHTML = "";

  let size = 30;

  for (let i = 0; i < amount; i += 1) {
    const box = document.createElement("div");

    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();
    box.style.margin = "5px";
    box.style.display = "inline-block";

    boxesDiv.append(box);

    size += 10;
  }
}

function destroyBoxes() {
  boxesDiv.innerHTML = "";
}

createBtn.addEventListener("click", () => {
  const value = Number(input.value);

  if (value >= 1 && value <= 100) {
    createBoxes(value);
    input.value = ""; // очищаємо input
  }
});

destroyBtn.addEventListener("click", () => {
  destroyBoxes();
});