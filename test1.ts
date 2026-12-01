class Line {
}

declare function pixels2Base64(pixels: string[][]): string;

var i = -1;

function handrender(): void {
    if (i < 60) {
        const canva = document.querySelector("canvas") as HTMLCanvasElement;
        i++;
        render(canva, i);
    }
}

function render(canvas: HTMLCanvasElement, int: number): void {
    canvas.width = 1000;
    canvas.height = 1000;
    const context = canvas.getContext("2d")!;
    console.time("3");
    const imageData = context.createImageData(1000, 1000);
    var dis2 = imageData.data;
    var track = 0;
    var boo = int % 2;
    for (let i = 0; i < 1000; i++) {
        for (let j = 0; j < 1000; j++) {
            if (
                (j >= (int % 10) * 100 && j < (int % 10 + 1) * 100)
                && (i >= (int / 10) * 100 && i < (int / 10 + 1) * 100)
            ) {
                dis2[track] = (0x00);
                track++;
                dis2[track] = (0x00);
                track++;
                dis2[track] = (0x00);
                track++;
                dis2[track] = (0xFF);
                track++;
            } else {
                dis2[track] = (0xFF);
                track++;
                dis2[track] = (0xFF);
                track++;
                dis2[track] = (0xFF);
                track++;
                dis2[track] = (0xFF);
                track++;
            }
        }
    }
    context.putImageData(imageData, 0, 0);
    console.timeEnd("3");
}

let dis2 = new Uint8ClampedArray(1000 * 1000 * 4);
let swit = true;

console.time("First");

function loop(int: number): void {
    render(canva, int);

    requestAnimationFrame(() => {
        console.timeEnd("4");
        console.time("4");
        if (int < 99) {
            loop(int + 1);
        } else {
            console.timeEnd("Second");
        }
    });
}

console.timeEnd("First");

const canva = document.querySelector("canvas") as HTMLCanvasElement;

console.time("Second");
loop(0);

function handler(): void {
    const dis2 = [["#000000ff", "#00000000"], ["#00000000", "#000000ff"]];
    const img2 = document.querySelector("img") as HTMLImageElement;
    img2.src = pixels2Base64(dis2);
}

document.getElementById("b")!.addEventListener("click", handler);
