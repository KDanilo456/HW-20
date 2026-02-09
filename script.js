let gallery = document.querySelector('.gallery');
let items = Array.from(document.querySelectorAll('.gallery > li'));

let acc = 0;
let styles;

let width = items.reduce((total,item) => {
  styles = getComputedStyle(item);

  return total + parseFloat(styles.width)
},0);

let totalWidth = width - parseFloat(styles.width);

document.addEventListener('keydown', event => {
    if (acc < 0) {
      acc = 0;
    }
    if (acc === totalWidth && event.code === 'ArrowRight') {
      return acc = totalWidth;
    }
    if (event.code === 'ArrowRight') {
      acc += 10;
    }
    if (event.code === 'ArrowLeft') {
      acc -= 10;
    }

    items.forEach(item => {
      item.style.transform = `translateX(-${acc}px)`
    });
});

let box = document.querySelector("#boxes");
let input = document.querySelector("#controls > input");
let btnCreate = document.querySelector('button[data-action="render"]');
let btnDestroy = document.querySelector('button[data-action="destroy"]');
let arr = [];

let num = 30;

let elemnt;

function createBoxes(amount) {
  if (amount > 100 || amount <= 0) {
    return alert("введіть число від 1 до 100");
  }

  for (let i = 1; i <= amount; i++) {
    elemnt = document.createElement("div");

    arr.push(elemnt);

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    elemnt.style.width = `${num}px`;
    elemnt.style.height = `${num}px`;
    elemnt.style.backgroundColor = `rgb(${r},${g},${b})`;
    elemnt.style.margin = "15px";

    box.append(elemnt);

    num += 10;
  }
}

function destroyBoxes() {
  arr.forEach((item) => {
    item.remove();
    num = 30;
  });
}

btnCreate.addEventListener("click", () => createBoxes(input.value));

btnDestroy.addEventListener("click", () => destroyBoxes());
