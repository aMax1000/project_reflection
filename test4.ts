import { Canvas, Line, getRandomArbitrary } from "./justapi.ts";

const rand = document.getElementsByName("rand")[0] as HTMLInputElement;
console.log(rand);
const canva = document.getElementById("test2") as HTMLCanvasElement;
const cont = canva.getContext("2d")!;
cont.fillStyle = "rgb(255,255,255)";
cont.fillRect(0, 0, 500, 500);
const can = new Canvas(canva, 20);
const but = document.getElementById("new") as HTMLButtonElement;
let figlines: Line[] = [];
function wrapper(): void {
    const template = document.querySelector("#productrow") as HTMLTemplateElement;
    figlines = [];
    let input: string = rand.value;
    const parent = document.getElementById("parent")!;
    const canvell = new Canvas(canva, 10);
    let figsconsole: unknown[] = [];
    for (let i = 0; i < (input as unknown as number); i++) {
        console.log(`============ELEMENT ${i}============`);
        figlines.push(new Line(getRandomArbitrary(-10, 10), getRandomArbitrary(-10, 10)));
        const clone = template.content.cloneNode(true) as DocumentFragment;
        const insideclone = clone.children[0] as HTMLElement;
        console.log(insideclone); 
        const canv = insideclone.getElementsByClassName("canv")[0] as HTMLCanvasElement;
        canvell.canvas = canv;
        const span = insideclone.getElementsByClassName("span")[0] as HTMLElement;
        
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
const linetemp=new Line(1.1, 2.2);
