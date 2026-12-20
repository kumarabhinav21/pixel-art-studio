const grid = document.getElementById("grid");
const colorpicker = document.getElementById("colorpicker");
const eraser = document.getElementById("eraser");
let isPainting = false;
let undoStack = [];
let redoStack = [];
for (let i = 1; i <= 256; i++) {
  let pixel = document.createElement("div");

  grid.appendChild(pixel);
}
grid.addEventListener("pointerdown", function (e) {
  isPainting = true;
});

document.addEventListener("pointerup", function () {
  isPainting = false;
});
grid.addEventListener("pointermove", function (e) {
  if (isPainting && isEraser) {
    e.target.style.backgroundColor = "white";
  } else if (isPainting && e.target !== grid) {
    e.target.style.backgroundColor = colorpicker.value;
  }
});
grid.addEventListener("click", function (e) {
  if (isEraser) {
    e.target.style.backgroundColor = "white";
  } else if (e.target !== grid) {
    e.target.style.backgroundColor = colorpicker.value;
  }
});
let isEraser = false;
eraser.addEventListener("click", function () {
  isEraser = !isEraser;
});
