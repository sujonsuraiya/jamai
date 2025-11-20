const items = document.querySelectorAll(".item");
const circle = document.querySelector(".circle");

let angle = 0;
let current = 0;

const total = items.length;
const step = 360 / total;

// POSITION ITEMS IN CIRCLE
items.forEach((item, i) => {
    const a = (i * step) * Math.PI / 180;
    const x = 180 * Math.cos(a);
    const y = 180 * Math.sin(a);

    item.style.left = `${225 + x - 85}px`;
    item.style.top = `${225 + y - 105}px`;
});

function update(){
    items.forEach(i => i.classList.remove("active"));
    items[current].classList.add("active");
}

update();

document.querySelector(".next").onclick = () => {
    current = (current + 1) % total;
    angle -= step;
    circle.style.transform = `rotate(${angle}deg)`;
    update();
};

document.querySelector(".prev").onclick = () => {
    current = (current - 1 + total) % total;
    angle += step;
    circle.style.transform = `rotate(${angle}deg)`;
    update();
};
