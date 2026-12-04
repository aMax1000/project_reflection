import { Canvas } from "./justapi.js";
class Editor extends Canvas {
    canvasontop;
    constructor(canvas, canvasontop, scale) {
        super(canvas, scale);
        this.canvasontop = canvasontop;
    }
}
