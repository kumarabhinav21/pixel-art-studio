const grid = document.getElementById("grid");
const colorpicker = document.getElementById("colorpicker");
const eraser = document.getElementById("eraser");

let isPainting = false;
let isEraser = false;

let undoStack = [];
let redoStack = [];

let currentStroke = [];

for (let i = 0; i < 256; i++) {
  let pixel = document.createElement("div");
  pixel.dataset.index = i;
  grid.appendChild(pixel);
}

function paintPixel(pixel) {
  let oldColor = pixel.style.backgroundColor || "white";
  let newColor = isEraser ? "white" : colorpicker.value;

  if (oldColor === newColor) return;

  let action = {
    pixel: pixel.dataset.index,
    oldColor: oldColor,
    newColor: newColor,
  };

  currentStroke.push(action);
  pixel.style.backgroundColor = newColor;
}

grid.addEventListener("pointerdown", function (e) {
  if (e.button !== 0 || e.target === grid) return;

  isPainting = true;
  currentStroke = [];

  paintPixel(e.target);
});

grid.addEventListener("pointermove", function (e) {
  if (isPainting && e.target !== grid) {
    paintPixel(e.target);
  }
});

function stopPainting() {
  if (!isPainting) return;

  isPainting = false;

  if (currentStroke.length > 0) {
    undoStack.push(currentStroke);
    redoStack = [];
  }

  currentStroke = [];
}

document.addEventListener("pointerup", stopPainting);
document.addEventListener("pointercancel", stopPainting);

eraser.addEventListener("click", function () {
  isEraser = !isEraser;
});

function undo() {
  if (undoStack.length === 0) return;

  let stroke = undoStack.pop();

  for (let i = stroke.length - 1; i >= 0; i--) {
    let action = stroke[i];
    let pixel = grid.children[action.pixel];
    pixel.style.backgroundColor = action.oldColor;
  }

  redoStack.push(stroke);
}

function redo() {
  if (redoStack.length === 0) return;

  let stroke = redoStack.pop();

  for (let action of stroke) {
    let pixel = grid.children[action.pixel];
    pixel.style.backgroundColor = action.newColor;
  }

  undoStack.push(stroke);
}

document.getElementById("undo").addEventListener("click", undo);
document.getElementById("redo").addEventListener("click", redo);
