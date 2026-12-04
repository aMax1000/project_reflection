import { Canvas, Line, getRandomArbitrary } from "./justapi.js";
const rand = document.getElementsByName("rand")[0];
console.log(rand);
const canva = document.getElementById("test2");
const cont = canva.getContext("2d");
cont.fillStyle = "rgb(255,255,255)";
cont.fillRect(0, 0, 500, 500);
const can = new Canvas(canva, 20);
const but = document.getElementById("new");
let figlines = [];
function wrapper() {
    const template = document.querySelector("#productrow");
    figlines = [];
    let input = rand.value;
    const parent = document.getElementById("parent");
    const canvell = new Canvas(canva, 10);
    let figsconsole = [];
    for (let i = 0; i < input; i++) {
        console.log(`============ELEMENT ${i}============`);
        figlines.push(new Line(getRandomArbitrary(-10, 10), getRandomArbitrary(-10, 10)));
        const clone = template.content.cloneNode(true);
        const insideclone = clone.children[0];
        console.log(insideclone);
        const canv = insideclone.getElementsByClassName("canv")[0];
        canvell.canvas = canv;
        const span = insideclone.getElementsByClassName("span")[0];
        console.log(`figlines[i]:`);
        console.log(figlines[i]);
        canvell.fig.addlinef(figlines[i]);
        span.innerText = `${i} maxdistance:\n${canvell.fig.longestdistance()}`;
        canvell.renderlines();
        const copy = structuredClone(canvell.fig);
        console.log(`canvell.fig:`);
        console.log(copy);
        parent.appendChild(clone);
    }
}
but.addEventListener("click", wrapper);
const linetemp = new Line(1.1, 2.2);
