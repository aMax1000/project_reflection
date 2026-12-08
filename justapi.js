export function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
}
export const maxrenderscale = 32767;
export const maxsafevalue = Number.MAX_SAFE_INTEGER / (2 * maxrenderscale);
export class RNG {
    m = 0x80000000; // 2**31
    a = 1103515245;
    c = 12345;
    state;
    constructor(seed) {
        // 0 stays falsy, same as the original `seed ? seed : ...`
        this.state = seed ? seed : Math.floor(Math.random() * (this.m - 1));
    }
    nextInt() {
        this.state = (this.a * this.state + this.c) % this.m;
        return this.state;
    }
    nextFloat() {
        // returns in range [0,1]
        return this.nextInt() / (this.m - 1);
    }
    nextRange(start, end) {
        // returns in range [start, end): including start, excluding end
        // can't modulu nextInt because of weak randomness in lower bits
        const rangeSize = end - start;
        const randomUnder1 = this.nextInt() / this.m;
        return start + Math.floor(randomUnder1 * rangeSize);
    }
    choice(array) {
        return array[this.nextRange(0, array.length)];
    }
}
export class Pair {
    first;
    second;
    constructor(a1, a2) {
        this.first = a1;
        this.second = a2;
    }
}
function compare(P1, P2) {
    return P1.first == P2.first && P1.second == P2.second;
}
function sqdistance(P1, P2) {
    return Math.pow(P1.first - P2.first, 2) + Math.pow(P1.second - P2.second, 2);
}
function distance(P1, P2) {
    return Math.sqrt(Math.pow(P1.first - P2.first, 2) + Math.pow(P1.second - P2.second, 2));
}
export class SingleLinkedList {
    a;
    next;
    constructor(a, next = null) {
        this.a = a;
        this.next = next;
    }
    ittbool(funct) {
        if (funct(this.a) ?? true) {
            this.itt(funct);
        }
    }
    itt(funct) {
        funct(this.a);
        this.itt(funct);
    }
    init(itt) {
        this.next = new SingleLinkedList(undefined);
        this.next.init(itt - 1);
    }
    push_back(a) {
        if (this.next == null) {
            this.next = new SingleLinkedList(a);
        }
        else {
            this.next.push_back(a);
        }
    }
    push_front(a) {
        const oldnode = new SingleLinkedList(a);
        oldnode.a = this.a;
        oldnode.next = this.next;
        this.a = a;
        this.next = oldnode;
    }
}
export class CircularBuffer {
    data = [];
    tail = 0;
    size = 0;
    constructor(a) {
        if (Array.isArray(a)) {
            this.data = structuredClone(a);
        }
        else {
            this.data = new Array(Math.floor(a));
        }
    }
    push_update(value) {
        if (this.size < this.data.length) {
            this.size++;
            for (let i = this.size; i > this.tail; i--) {
                this.data[i] = this.data[i + 1];
            }
        }
        this.push_noupdate(value);
    }
    push_noupdate(value) {
        if (this.size > 0) {
            this.tail = (this.tail + 1) % this.data.length;
            this.data[this.tail] = value;
        }
    }
    atg(i) {
        return this.data[(this.tail + 1 + i) % this.data.length];
    }
    ats(i, value) {
        this.data[(this.tail + 1 + i) % this.data.length] = value;
    }
    getindex(i) {
        return (this.tail + 1 + i) % this.data.length;
    }
    getend() {
        return this.data[this.tail];
    }
    setend(value) {
        this.data[this.tail] = value;
    }
    get_size() {
        return this.size;
    }
    getarr() {
        return this.data;
    }
}
;
export class Line {
    coef;
    move;
    constructor(coef, move) {
        this.coef = coef;
        this.move = move;
    }
    create(point1, point2) {
        this.coef = (point2.second - point1.second) / (point2.first - point1.first);
        this.move = point1.second - this.coef * point1.first;
    }
    funct(x) {
        return this.coef * x + this.move;
    }
    isover(x, y) {
        return (x * this.coef + this.move) > y;
    }
    isunder(x, y) {
        return (x * this.coef + this.move) < y;
    }
    intersection(line) {
        const co = this.coef - line.coef;
        if (co) {
            const x = (-this.move + line.move) / co;
            return new Pair(x, (x * this.coef + this.move));
        }
        else {
            console.log("ERRROR PARALELING LINES");
            return undefined;
        }
    }
    intersectionx(line) {
        const co = this.coef - line.coef;
        if (co) {
            const x = (-this.move + line.move) / co;
            return x;
        }
        else {
            console.log("ERRROR PARALELING LINES");
            return undefined;
        }
    }
    intersectiony(line) {
        const co = this.coef - line.coef;
        if (co) {
            const x = (-this.move + line.move) / co;
            return x * this.coef + this.move;
        }
        else {
            console.log("ERRROR PARALELING LINES");
            return undefined;
        }
    }
    rotated() {
        return new Line(-1 / this.coef, this.move / this.coef);
    }
    reverse() {
        return new Line(-this.coef, -this.move);
    }
    strprint() {
        return `coef: ${this.coef}\nmove: ${this.move} \n`;
    }
    yfilp() {
        return new Line(-this.coef, this.move);
    }
    perpendicular(point) {
        const newcoef = -1 / this.coef;
        const newmove = point.second - newcoef * point.first;
        return new Line(newcoef, newmove);
    }
}
export class Secarr {
    linearr;
    secup;
    b;
    constructor(b = false) {
        this.linearr = [];
        this.secup = [-maxsafevalue, maxsafevalue];
        this.b = b;
    }
    findcross(line) {
        let i = 0;
        if (this.secup[0] == -maxsafevalue) {
            if (line.coef > this.linearr[i].coef) {
                return -1;
            }
            if (line.coef == this.linearr[i].coef && line.move < this.linearr[i].move) {
                return -1;
            }
        }
        else {
            if (line.funct(this.secup[0]) <=
                this.linearr[0].funct(this.secup[0])) {
                return -1;
            }
        }
        while (i < this.linearr.length && line.coef < this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i]) <= this.secup[i + 1]
                && line.intersectionx(this.linearr[i]) >= this.secup[i]) {
                return i;
            }
            i++;
        }
        return -2;
    }
    findcrossrev(line) {
        let i = this.linearr.length - 1;
        if (this.secup[this.secup.length - 1] == maxsafevalue) {
            if (line.coef > this.linearr[i].coef) {
                return this.linearr.length;
            }
            if (line.coef == this.linearr[i].coef && line.move < this.linearr[i].move) {
                return this.linearr.length;
            }
        }
        else {
            if (line.funct(this.secup[this.secup.length - 1]) >=
                this.linearr[this.linearr.length - 1].funct(this.secup[this.secup.length - 1])) {
                return this.linearr.length;
            }
        }
        while (i >= 0 && line.coef < this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i]) <= this.secup[i + 1]
                && line.intersectionx(this.linearr[i]) >= this.secup[i]) {
                return i;
            }
            i--;
        }
        return -2;
    }
    findcrossalt(line) {
        let i = 0;
        if (this.secup[0] == -maxsafevalue) {
            if (line.coef < this.linearr[i].coef) {
                return -1;
            }
            if (line.coef == this.linearr[i].coef && line.move > this.linearr[i].move) {
                return -1;
            }
        }
        else {
            if (line.funct(this.secup[0]) >=
                this.linearr[0].funct(this.secup[0])) {
                return -1;
            }
        }
        while (i < this.linearr.length && line.coef > this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i]) <= this.secup[i + 1]
                && line.intersectionx(this.linearr[i]) >= this.secup[i]) {
                return i;
            }
            i++;
        }
        return -2;
    }
    findcrossrevalt(line) {
        let i = this.linearr.length - 1;
        if (this.secup[this.secup.length - 1] == maxsafevalue) {
            if (line.coef < this.linearr[i].coef) {
                return this.linearr.length;
            }
            if (line.coef == this.linearr[i].coef && line.move > this.linearr[i].move) {
                return this.linearr.length;
            }
        }
        else {
            console.log("findcrossrevalt");
            console.log(line.funct(this.secup[this.secup.length - 1]));
            console.log(this.linearr[this.linearr.length - 1].funct(this.secup[this.secup.length - 1]));
            if (line.funct(this.secup[this.secup.length - 1]) <=
                this.linearr[this.linearr.length - 1].funct(this.secup[this.secup.length - 1])) {
                return this.linearr.length;
            }
        }
        while (i >= 0 && line.coef > this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i]) <= this.secup[i + 1]
                && line.intersectionx(this.linearr[i]) >= this.secup[i]) {
                return i;
            }
            i--;
        }
        return -2;
    }
    linecrossing(line) {
        if (this.linearr.length == 0) {
            return new Pair(-1, 0);
        }
        let p1;
        let p2;
        if (this.b) {
            p1 = this.findcrossalt(line);
            if (p1 == -2) {
                console.log(`1p1:${p1}`);
                return new Pair(-2, -2);
            }
            p2 = this.findcrossrev(line);
            if (p2 == -2) {
                console.log(`1p1,p2:${p1} ${p2}`);
                return new Pair(-2, -2);
            }
        }
        else {
            p1 = this.findcross(line);
            if (p1 == -2) {
                console.log(`2p1:${p1}`);
                return new Pair(-2, -2);
            }
            p2 = this.findcrossrevalt(line);
            if (p2 == -2) {
                console.log(`2p1,p2:${p1} ${p2}`);
                return new Pair(-2, -2);
            }
        }
        console.log(`p1,p2:${p1} ${p2}`);
        if (p2 - p1 < 1) {
            console.log("ERROR p1-p2");
        }
        return new Pair(p1, p2);
    }
    strprint() {
        let a = `sec:${this.secup[0]}\n\n`;
        for (let i = 0; i < this.linearr.length; i++) {
            a += this.linearr[i].strprint();
            a += `\nsec: ${this.secup[i + 1]}\n\n`;
        }
        if (this.linearr.length == 0) {
            a += `sec: ${this.secup[1]}\n`;
        }
        return a;
    }
    cut(line) {
        console.log("cut");
        if (this.linearr.length == 0) {
            return -maxsafevalue;
        }
        console.log("cut2");
        if (line.coef <= this.linearr[0].coef) {
            return -maxsafevalue;
        }
        console.log("cut3");
        const index = this.findcrossalt(line);
        console.log(`index:${index}`);
        const intersect = line.intersectionx(this.linearr[index]);
        console.log(`intersect:${intersect}`);
        this.secup.splice(0, index + 1, intersect);
        this.linearr.splice(0, index);
        return intersect;
    }
    cutrev(line) {
        console.log("cutrev");
        if (this.linearr.length == 0) {
            return maxsafevalue;
        }
        console.log("cutrev2");
        if (line.coef >= this.linearr[this.linearr.length - 1].coef) {
            return maxsafevalue;
        }
        console.log("cutrev3");
        const index = this.findcrossrev(line);
        console.log(`index:${index}`);
        const intersect = line.intersectionx(this.linearr[index]);
        console.log(`intersect:${intersect}`);
        this.secup.splice(index + 1, this.secup.length - index, intersect);
        this.linearr.splice(index + 1, this.linearr.length - index);
        return intersect;
    }
    cutalt(line) {
        console.log("cutalt");
        if (this.linearr.length == 0) {
            return -maxsafevalue;
        }
        if (line.coef >= this.linearr[0].coef) {
            return -maxsafevalue;
        }
        console.log("cutalt3");
        const index = this.findcross(line);
        console.log(`index:${index}`);
        const intersect = line.intersectionx(this.linearr[index]);
        console.log(`intersect:${intersect}`);
        this.secup.splice(0, index + 1, intersect);
        this.linearr.splice(0, index);
        return intersect;
    }
    cutrevalt(line) {
        console.log("cutrevalt");
        if (this.linearr.length == 0) {
            return maxsafevalue;
        }
        console.log("cutrevalt2");
        if (line.coef <= this.linearr[this.linearr.length - 1].coef) {
            return maxsafevalue;
        }
        console.log("cutrevalt3");
        const index = this.findcrossrevalt(line);
        console.log(`index:${index}`);
        const intersect = line.intersectionx(this.linearr[index]);
        console.log(`intersect:${intersect}`);
        this.secup.splice(index + 1, this.secup.length - index, intersect);
        this.linearr.splice(index + 1, this.linearr.length - index);
        return intersect;
    }
    sqlongestdistancesecarr(max = 0) {
        if (this.linearr.length > 0) {
            for (let i = 0; i < this.secup.length - 1; i++) {
                for (let j = i + 1; j < this.secup.length; j++) {
                    max = Math.max(max, sqdistance(new Pair(this.secup[i], this.linearr[i].funct(this.secup[i])), new Pair(this.secup[j], this.linearr[j - 1].funct(this.secup[j]))));
                }
            }
        }
        return max;
    }
}
export class Fig {
    arrup;
    arrdown;
    intersectup;
    intersectdown;
    constructor(linearray = []) {
        this.arrup = new Secarr();
        this.arrdown = new Secarr(true);
        this.intersectup = -maxsafevalue;
        this.intersectdown = maxsafevalue;
        /*for (const line of linearray) {
            if (line.move > 0) {
                this.arrup.push(line);
            } else if (line.move < 0) {
                this.arrdown.push(line);
            } else {
                console.log("ERROR OF LINES 0");
            }
        }*/
    }
    spicingup(coordpair, line) {
        if (compare(coordpair, new Pair(-2, -2))) {
            return;
        }
        const p1 = coordpair.first;
        const p2 = coordpair.second;
        const counter = p2 - p1 - 1;
        if (counter < 0) {
            console.log("something went very wrong in linefinder");
        }
        let inter1;
        let inter2;
        console.log(`p1: ${p1}`);
        if (p1 != -1) {
            console.log("normal1");
            inter1 = line.intersectionx(this.arrup.linearr[p1]);
        }
        else {
            console.log("strange1");
            inter1 = this.arrdown.cut(line);
            this.intersectup = inter1;
        }
        console.log(`inter1:${inter1}`);
        if (p2 != this.arrup.linearr.length) {
            console.log("normal2");
            inter2 = line.intersectionx(this.arrup.linearr[p2]);
        }
        else {
            console.log("strange2");
            inter2 = this.arrdown.cutrev(line);
            this.intersectdown = inter2;
        }
        console.log(`inter2:${inter2}`);
        if (inter1 != inter2) {
            // array != 0 is always true; cast only satisfies the type checker
            if (this.arrup.linearr != 0) {
                this.arrup.secup.splice(p1 + 1, counter + 1, inter1, inter2);
            }
            else {
                this.arrup.secup[0] = inter1;
                this.arrup.secup[1] = inter2;
            }
            this.arrup.linearr.splice(p1 + 1, counter, line);
        }
    }
    spicingdown(coordpair, line) {
        if (compare(coordpair, new Pair(-2, -2))) {
            return;
        }
        const p1 = coordpair.first;
        const p2 = coordpair.second;
        const counter = p2 - p1 - 1;
        let inter1;
        let inter2;
        if (p1 != -1) {
            inter1 = line.intersectionx(this.arrdown.linearr[p1]);
        }
        else {
            inter1 = this.arrup.cutalt(line);
            this.intersectup = inter1;
        }
        if (p2 != this.arrdown.linearr.length) {
            inter2 = line.intersectionx(this.arrdown.linearr[p2]);
        }
        else {
            inter2 = this.arrup.cutrevalt(line);
            this.intersectdown = inter2;
        }
        if (inter1 != inter2) { //this.intersectup
            if (this.arrdown.linearr != 0) {
                this.arrdown.secup.splice(p1 + 1, counter + 1, inter1, inter2);
            }
            else {
                this.arrdown.secup[0] = inter1;
                this.arrdown.secup[1] = inter2;
            }
            this.arrdown.linearr.splice(p1 + 1, counter, line);
        }
    }
    addlinef(line) {
        if (line.move > 0) {
            this.spicingup(this.arrup.linecrossing(line), line);
        }
        else if (line.move < 0) {
            this.spicingdown(this.arrdown.linecrossing(line), line);
        }
        else {
            console.log(`move 0 ERROR`);
        }
    }
    checkisnotinifinte() {
        return maxsafevalue == this.intersectdown || -maxsafevalue == this.intersectup;
    }
    longestdistance(max = 0) {
        max = this.arrup.sqlongestdistancesecarr(max);
        console.log(`max:${max}`);
        max = this.arrdown.sqlongestdistancesecarr(max);
        console.log(`max:${max}`);
        for (let i = 1; i < this.arrup.secup.length - 1; i++) {
            for (let j = 1; j < this.arrdown.secup.length - 1; j++) {
                max = Math.max(max, sqdistance(new Pair(this.arrup.secup[i], this.arrup.linearr[i].funct(this.arrup.secup[i])), new Pair(this.arrdown.secup[j], this.arrdown.linearr[j].funct(this.arrdown.secup[j]))));
            }
        }
        console.log(`max:${max}`);
        for (let i = 1; i < this.arrdown.secup.length - 1; i++) {
            for (let j = 1; j < this.arrup.secup.length - 1; j++) {
                max = Math.max(max, sqdistance(new Pair(this.arrdown.secup[i], this.arrdown.linearr[i].funct(this.arrdown.secup[i])), new Pair(this.arrup.secup[j], this.arrup.linearr[j].funct(this.arrup.secup[j]))));
            }
        }
        console.log(`max:${max}`);
        return Math.sqrt(max);
    }
    strprint() {
        let a = "ARRUP:\n\n";
        a += this.arrup.strprint();
        a += "\n\n ARRDOWN:\n\n";
        a += this.arrdown.strprint();
        return a;
    }
}
export class Canvas {
    canvas;
    fig;
    renderscale;
    offsety;
    offsetx;
    constructor(canvas, renderscale = 1, offsetx = canvas.width / 2, offsety = canvas.height / 2) {
        this.canvas = canvas;
        this.renderscale = renderscale;
        this.offsetx = offsetx;
        this.offsety = offsety;
        this.fig = new Fig();
    }
    drawline(line, lim1, lim2) {
        const ctx = this.canvas.getContext("2d");
        const canvasy1 = -this.offsety / this.renderscale;
        const canvasy2 = (this.canvas.height - this.offsety) / this.renderscale;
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
    renderlines() {
        const context = this.canvas.getContext("2d");
        const clone = this.fig;
        for (let i = 0; i < clone.arrup.linearr.length; i++) {
            context.strokeStyle = "blue";
            context.lineWidth = 2;
            const templine1 = clone.arrup.linearr[i];
            this.drawline(templine1.rotated(), clone.arrup.secup[i], clone.arrup.secup[i + 1]);
        }
        for (let i = 0; i < clone.arrdown.linearr.length; i++) {
            context.strokeStyle = "yellow";
            context.lineWidth = 2;
            const templine2 = clone.arrdown.linearr[i];
            this.drawline(templine2.rotated(), clone.arrdown.secup[i], clone.arrdown.secup[i + 1]);
        }
    }
    renderbreakpoints() {
        const context = this.canvas.getContext("2d");
        for (const br of this.fig.arrup.secup) {
            context.strokeStyle = "red";
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(0, br * this.renderscale + this.offsety);
            context.lineTo(this.canvas.height, br * this.renderscale + this.offsety);
            context.stroke();
        }
        for (const br of this.fig.arrdown.secup) {
            context.strokeStyle = "green";
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(0, br * this.renderscale + this.offsety);
            context.lineTo(this.canvas.height, br * this.renderscale + this.offsety);
            context.stroke();
        }
    }
    figtocanvasline(figlines) {
        this.fig = new Fig();
        for (const line of figlines) {
            this.fig.addlinef(line);
        }
        this.figtocanvas();
    }
    figtocanvas() {
        const step = 1 / this.renderscale;
        const context = this.canvas.getContext("2d");
        const imageData = context.createImageData(this.canvas.height, this.canvas.width);
        const dis2 = imageData.data;
        let ittup = 0;
        let ittdown = 0;
        const ibase = Math.floor(Math.max(0, (this.fig.intersectup * this.renderscale + this.offsety)));
        let currenti = -(this.offsety - ibase) / this.renderscale;
        let track = ibase * this.canvas.height * 4;
        let startj;
        let endj;
        for (let i = ibase; i < Math.min(this.canvas.height, this.fig.intersectdown * this.renderscale + this.offsety); i++) {
            while (this.fig.arrup.secup[ittup + 1] < currenti) {
                ittup++;
            }
            while (this.fig.arrdown.secup[ittdown + 1] < currenti) {
                ittdown++;
            }
            if (this.fig.arrup.linearr.length != 0) {
                endj = Math.min(this.canvas.width, Math.floor(this.fig.arrup.linearr[ittup].funct(currenti) * this.renderscale) + this.offsetx);
            }
            else {
                endj = this.canvas.width;
            }
            if (this.fig.arrdown.linearr.length != 0) {
                startj = Math.max(0, Math.floor(this.fig.arrdown.linearr[ittdown].funct(currenti) * this.renderscale) + this.offsetx);
            }
            else {
                startj = 0;
            }
            if (startj < endj) {
                track += startj * 4;
                for (let j = startj; j < endj; j++) {
                    dis2[track] = (0x00);
                    track++;
                    dis2[track] = (0xFF);
                    track++;
                    dis2[track] = (0x00);
                    track++;
                    dis2[track] = (0xFF);
                    track++;
                }
                track += (this.canvas.width - endj) * 4;
            }
            else {
                track += this.canvas.width * 4;
            }
            currenti += step;
        }
        context.putImageData(imageData, 0, 0);
    }
}
class Point {
    ax;
    ay;
    minangle;
    maxangle;
    constructor(ax, ay, minangle = undefined, maxangle = undefined) {
        this.ax = ax;
        this.ay = ay;
        this.minangle = minangle;
        this.maxangle = maxangle;
    }
}
export class ReflectCan extends Canvas {
    framerate = 60;
    speedpersec = 1;
    createbuckets = undefined;
    deletebuckets = undefined;
    constructor(canvas, renderscale = 1, speedpersec = 1, framerate = 60, offsetx = canvas.width / 2, offsety = canvas.height / 2) {
        super(canvas, renderscale, offsetx, offsety);
        this.speedpersec = speedpersec;
        this.framerate = framerate;
    }
    addincreatebuckets(a, index, whatarr, point1 = null, point2 = null) {
        let limit = undefined;
        let line = undefined;
        if (whatarr) {
            //whatarr is true as this.b, so downarr
            limit = new Pair(this.fig.arrdown.secup[index], this.fig.arrdown.secup[index + 1]);
            line = this.fig.arrdown.linearr[index];
        }
        else {
            limit = new Pair(this.fig.arrup.secup[index], this.fig.arrup.secup[index + 1]);
            line = this.fig.arrup.linearr[index];
        }
        if (point1 == null) {
            point1 = new Pair(limit.first, line.funct(limit.first));
        }
        if (point2 == null) {
            point2 = new Pair(limit.second, line.funct(limit.second));
        }
        if (whatarr) {
        }
        else {
        }
    }
    compile() {
        this.deletebuckets
            = new CircularBuffer(this.fig.longestdistance() *
                this.framerate / this.speedpersec);
        this.createbuckets
            = new CircularBuffer(this.fig.longestdistance() *
                this.framerate / this.speedpersec);
    }
    pushreflections(a) {
        if (a.maxangle == undefined || a.minangle == undefined) {
            console.log("error");
        }
        //wokr both if inside
        if (a.ax > this.fig.intersectup) {
            let uppair = new Pair(this.fig.arrup.linearr.length, this.fig.arrup.linearr.length);
            let downpair = new Pair(this.fig.arrdown.linearr.length, this.fig.arrdown.linearr.length);
            if (a.maxangle.funct(this.fig.intersectdown) > 0) {
                uppair.first = this.fig.arrup.findcrossrev(a.maxangle);
                if (uppair.first == -2) {
                    console.log("possibly error");
                }
            }
            else {
                downpair.first = -this.fig.arrdown.findcrossrevalt(a.maxangle);
                if (downpair.first == -2) {
                    console.log("possibly error");
                }
            }
            if (a.minangle.funct(this.fig.intersectdown) > 0) {
                uppair.second = this.fig.arrup.findcrossrev(a.minangle);
                if (uppair.second == -2) {
                    console.log("possibly error");
                }
            }
            else {
                downpair.second = -this.fig.arrdown.findcrossrevalt(a.minangle);
                if (downpair.second == -2) {
                    console.log("possibly error");
                }
            }
            firstpart: {
                if (uppair.first != this.fig.arrup.linearr.length && uppair.second != this.fig.arrup.linearr.length) {
                    break firstpart;
                }
                if (uppair.first == uppair.second) {
                    /*this.createbuckets.atg().push(
                        new Point()
                    )*/
                    break firstpart;
                }
                else {
                    this.createbuckets;
                    if (uppair.second != this.fig.arrup.linearr.length) {
                        this.createbuckets;
                    }
                }
                for (let i = uppair.first + 1; i < uppair.second; i++) {
                    this.createbuckets;
                }
            }
            if (a.minangle.funct(this.fig.intersectdown) > 0) {
                uppair.second = this.fig.arrup.findcrossrev(a.minangle);
                if (uppair.second == -2) {
                    console.log("possibly error");
                }
            }
            else {
                downpair.second = -this.fig.arrdown.findcrossrevalt(a.minangle);
                if (downpair.second == -2) {
                    console.log("possibly error");
                }
            }
            if (uppair.first != this.fig.arrup.linearr.length && uppair.second != this.fig.arrup.linearr.length) {
                //break firstpart;
            }
            if (uppair.first == uppair.second) {
                /*this.createbuckets.atg().push(
                    new Point()
                )*/
                //break firstpart;
            }
            else {
                this.createbuckets;
                if (uppair.second != this.fig.arrup.linearr.length) {
                    this.createbuckets;
                }
            }
            for (let i = downpair.first + 1; i < downpair.second; i++) {
                this.createbuckets;
            }
        }
        if (a.ax < this.fig.intersectdown) {
            if (a.maxangle.funct(this.fig.intersectup) > 0) {
                this.fig.arrup.findcrossalt(a.maxangle);
            }
            else {
                this.fig.arrdown.findcross(a.maxangle);
            }
            if (a.minangle.funct(this.fig.intersectup) > 0) {
                this.fig.arrup.findcrossalt(a.minangle);
            }
            else {
                this.fig.arrdown.findcross(a.minangle);
            }
        }
    }
    tick() {
        let zeroindex = this.createbuckets.getindex(0);
        for (let a of this.createbuckets.data[zeroindex]) {
            this.pushreflections(a);
        }
        this.deletebuckets.push_noupdate(this.createbuckets.atg(0));
        this.createbuckets.push_noupdate([]);
    }
}
