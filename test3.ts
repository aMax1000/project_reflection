import { Canvas, Fig, Line } from "./justapi.ts";

declare const test1: HTMLCanvasElement;
const canva = document.getElementById("test1") as HTMLCanvasElement;
const cont = test1.getContext("2d")!;
cont.fillStyle = "rgb(255,255,255)";
cont.fillRect(0, 0, 500, 500);
var can = new Canvas(canva, 75);
can.fig.addlinef(new Line(2, -1));
can.fig.addlinef(new Line(1, -1));
can.fig.addlinef(new Line(2, 1));
console.log("-");

console.log("-");

console.log("-");
can.fig.addlinef(new Line(-2, 1));

console.log("-");

console.log(can.fig.strprint());



can.figtocanvas();
can.renderlines();
can.renderbreakpoints();
