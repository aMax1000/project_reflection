import { Canvas, Line, Pair } from "./justapi.js";
export class Editor extends Canvas {
    canvasontop;
    constructor(canvas, canvasontop, scale) {
        super(canvas, scale);
        this.canvasontop = canvasontop;
        this.canvasontop.addEventListener("mousemove", (event) => {
            this.canvasontop.getContext("2d")?.clearRect(0, 0, this.canvasontop?.width || 0, this.canvasontop?.height || 0);
            this.displaylineedit(event);
        });
        this.canvasontop.addEventListener("click", (event) => {
            this.addlineedit(event);
        });
    }
    drawlinetop(line, lim1, lim2) {
        const ctx = this.canvasontop.getContext("2d");
        const canvasy1 = -this.offsety / this.renderscale;
        const canvasy2 = (this.canvasontop.height - this.offsety) / this.renderscale;
        const y1 = (lim1 == null ? canvasy1 : Math.max(canvasy1, lim1));
        const y2 = (lim2 == null ? canvasy2 : Math.min(canvasy2, lim2));
        if (y1 > y2)
            return;
        const x1 = -y1 / line.coef - line.move / line.coef;
        const x2 = -y2 / line.coef - line.move / line.coef;
        ctx.beginPath();
        ctx.moveTo(this.offsetx + x1 * this.renderscale, this.offsety + y1 * this.renderscale);
        ctx.lineTo(this.offsetx + x2 * this.renderscale, this.offsety + y2 * this.renderscale);
        ctx.stroke();
    }
    lineedit(relativecoords) {
        const tempcoords = new Pair((relativecoords.second - this.offsety) / this.renderscale, (relativecoords.first - this.offsetx) / this.renderscale);
        //console.log(tempcoords)
        let templine = new Line(0, 0);
        templine.create(new Pair(0, 0), new Pair(tempcoords.first, tempcoords.second));
        const line = templine.perpendicular(new Pair(tempcoords.first, tempcoords.second));
        this.drawlinetop(line.rotated());
        return line;
    }
    displaylineedit(click) {
        let relativecoords = new Pair(click.offsetX, click.offsetY);
        const line = this.lineedit(relativecoords);
        //this.drawlinetop(line);
    }
    addlineedit(click) {
        let relativecoords = new Pair(click.offsetX, click.offsetY);
        const line = this.lineedit(relativecoords);
        this.fig.addlinef(line);
        this.figtocanvas();
        this.renderlines();
    }
}
document.addEventListener("DOMContentLoaded", function () {
    const canvasontop = document.getElementById("canvasontop");
    const canvas = document.getElementById("canvas");
    console.log(canvas.width);
    console.log(canvas.height);
    const editor = new Editor(canvas, canvasontop, 30);
    let line = new Line(0, 0);
    line.create(new Pair(0, 0), new Pair(1, 0.0001));
    editor.drawline(line);
    console.log(canvas);
    console.log(editor.canvas);
    console.log(canvasontop);
    console.log(editor);
});
