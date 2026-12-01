import { Canvas, Line, getRandomArbitrary } from "./justapi.ts";

class Editor extends Canvas {
    canvasontop: HTMLCanvasElement;
    constructor(canvas: HTMLCanvasElement, canvasontop: HTMLCanvasElement, scale: number) {
        super(canvas, scale);
        this.canvasontop = canvasontop;
    }
}