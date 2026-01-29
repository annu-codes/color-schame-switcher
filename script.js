
const boxes = document.querySelectorAll('.color-box');

boxes.forEach((box) => {
  box.addEventListener('click', function () {
    const color = this.dataset.color;   // data-color read karega
    document.body.style.backgroundColor = color;
  });
});
