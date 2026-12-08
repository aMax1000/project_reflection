export function getRandomArbitrary(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

export const maxrenderscale = 32767;
export const maxsafevalue = Number.MAX_SAFE_INTEGER / (2 * maxrenderscale);

export class RNG {
    m = 0x80000000; // 2**31
    a = 1103515245;
    c = 12345;
    state: number;

    constructor(seed?: number) {
        // 0 stays falsy, same as the original `seed ? seed : ...`
        this.state = seed ? seed : Math.floor(Math.random() * (this.m - 1));
    }

    nextInt(): number {
        this.state = (this.a * this.state + this.c) % this.m;
        return this.state;
    }

    nextFloat(): number {
        // returns in range [0,1]
        return this.nextInt() / (this.m - 1);
    }

    nextRange(start: number, end: number): number {
        // returns in range [start, end): including start, excluding end
        // can't modulu nextInt because of weak randomness in lower bits
        const rangeSize = end - start;
        const randomUnder1 = this.nextInt() / this.m;
        return start + Math.floor(randomUnder1 * rangeSize);
    }

    choice<T>(array: T[]): T {
        return array[this.nextRange(0, array.length)];
    }
}

export class Pair<T1, T2> {
    first: T1;
    second: T2;

    constructor(a1: T1, a2: T2) {
        this.first = a1;
        this.second = a2;
    }
}

function compare<T1,T2>(P1: Pair<T1,T2>,P2:Pair<T1,T2>):boolean{
    return P1.first==P2.first&&P1.second==P2.second
}
function sqdistance(P1:Pair<number,number>,P2:Pair<number,number>):number{
    return Math.pow(P1.first-P2.first,2)+Math.pow(P1.second-P2.second,2)
}
function distance(P1:Pair<number,number>,P2:Pair<number,number>):number{
    return Math.sqrt(Math.pow(P1.first-P2.first,2)+Math.pow(P1.second-P2.second,2))
}



export class SingleLinkedList<T1>{
    a:T1
    next: SingleLinkedList<T1>|null
    constructor(a:T1,next:SingleLinkedList<T1>|null=null){
        this.a=a
        this.next=next
    }

    ittbool(funct:(a: T1)=>boolean|undefined):void{
        if (funct(this.a)??true){
            this.itt(funct)
        }
    }
    itt(funct:(a: T1)=>any):void{
        funct(this.a)
        this.itt(funct)
    }
    init(itt: number):void{
        this.next=new SingleLinkedList(undefined as unknown as T1);
        this.next.init(itt-1) 
    }
    push_back(a: T1):void{
        if (this.next==null){
            this.next=new SingleLinkedList(a)
        }else{
            this.next.push_back(a)
        }
    }
    push_front(a: T1):void{
        const oldnode=new SingleLinkedList(a)
        oldnode.a=this.a
        oldnode.next=this.next
        this.a=a
        this.next=oldnode
    }
}

export class CircularBuffer<T> {
    data:T[] = [];
    tail = 0;
    size = 0;
    constructor(a: number|T[]) {
        if (Array.isArray(a)) {
            this.data = structuredClone(a);
        } else {
            this.data = new Array<T>(Math.floor(a));
        }
    }
    push_update(value: T): void {
        if(this.size<this.data.length){
            this.size++;
            for(let i=this.size;i>this.tail;i--){
                this.data[i]=this.data[i+1]
            }
        }
        this.push_noupdate(value);
    }
   push_noupdate(value: T): void {
        if(this.size>0){
            this.tail = (this.tail + 1) % this.data.length;
            this.data[this.tail] = value;
        }
    }

    atg (i: number): T {
        return this.data[(this.tail +1 + i) % this.data.length];
    }
    ats(i: number, value: T): void {
        this.data[(this.tail +1 + i) % this.data.length] = value;
    }
    getindex(i: number): number {
        return (this.tail +1 + i) % this.data.length;
    }
    getend(): T {
        return this.data[this.tail];
    }
    setend(value: T): void {
        this.data[this.tail] = value;
    }
    get_size(): number {
        return this.size;
    }
    getarr() {
        return this.data;
    }
};



export class Line {
    coef: number;
    move: number;

    constructor(coef: number, move: number) {
        this.coef = coef;
        this.move = move;
    }
    create(point1: Pair<number,number>, point2: Pair<number,number>):void{
        this.coef = (point2.second - point1.second) / (point2.first - point1.first);
        this.move = point1.second - this.coef * point1.first;
    }

    funct(x: number): number {
        return this.coef * x + this.move;
    }

    isover(x: number, y: number): boolean {
        return (x * this.coef + this.move) > y;
    }

    isunder(x: number, y: number): boolean {
        return (x * this.coef + this.move) < y;
    }

    intersection(line: Line): Pair<number,number> | undefined {
        const co = this.coef - line.coef;
        if (co) {
            const x = (-this.move + line.move) / co;
            return new Pair(x, (x * this.coef + this.move));
        } else {
            console.log("ERRROR PARALELING LINES");
            return undefined;
        }
    }

    intersectionx(line: Line): number | undefined {
        const co = this.coef - line.coef;
        if (co) {
            const x = (-this.move + line.move) / co;
            return x;
        } else {
            console.log("ERRROR PARALELING LINES");
            return undefined;
        }
    }

    intersectiony(line: Line): number | undefined {
        const co = this.coef - line.coef;
        if (co) {
            const x = (-this.move + line.move) / co;
            return x * this.coef + this.move;
        } else {
            console.log("ERRROR PARALELING LINES");
            return undefined;
        }
    }

    rotated(): Line {
        return new Line(-1 / this.coef, this.move / this.coef);
    }

    reverse(): Line {
        return new Line(-this.coef, -this.move);
    }

    strprint(): string {
        return `coef: ${this.coef}\nmove: ${this.move} \n`;
    }

    yfilp(): Line {
        return new Line(-this.coef, this.move);
    }

    perpendicular(point: Pair<number,number>): Line {
        const newcoef = -1 / this.coef;
        const newmove = point.second - newcoef * point.first;
        return new Line(newcoef, newmove);
    }
}

export class Secarr {
    linearr: Line[];
    secup: number[];
    b: boolean;

    constructor(b = false) {
        this.linearr = [];
        this.secup = [-maxsafevalue, maxsafevalue];
        this.b = b;
    }

    findcross(line: Line): number {
        let i = 0;
        if(this.secup[0]==-maxsafevalue){
            if (line.coef > this.linearr[i].coef) { return -1; }
            if (line.coef == this.linearr[i].coef && line.move < this.linearr[i].move) {
                return -1;
            }
        }else{
            if(line.funct(this.secup[0])<=
                this.linearr[0].funct(this.secup[0])
              ){
                return -1
            }
        }
        while (i < this.linearr.length && line.coef < this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i])! <= this.secup[i+1]
            && line.intersectionx(this.linearr[i])! >= this.secup[i]) {
                return i;
            }
            i++;
        }
        return -2;
    }

    findcrossrev(line: Line): number {
        let i = this.linearr.length - 1;
        if(this.secup[this.secup.length-1]==maxsafevalue){
            if (line.coef > this.linearr[i].coef) { return this.linearr.length; }
            if (line.coef == this.linearr[i].coef && line.move < this.linearr[i].move) {
                return this.linearr.length;
            }
        }else{
            if(line.funct(this.secup[this.secup.length-1])>=
            this.linearr[this.linearr.length-1].funct(this.secup[this.secup.length-1])){
                return this.linearr.length
            }
        }
        while (i >= 0 && line.coef < this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i])! <= this.secup[i+1]
            && line.intersectionx(this.linearr[i])! >= this.secup[i]) {
                return i;
            }
            i--;
        }
        return -2;
    }

    findcrossalt(line: Line): number {
        let i = 0;
        if(this.secup[0]==-maxsafevalue){
            if (line.coef < this.linearr[i].coef) { return -1; }
            if (line.coef == this.linearr[i].coef && line.move > this.linearr[i].move) {
                return -1;
            }
        }else{
            if(line.funct(this.secup[0])>=
                this.linearr[0].funct(this.secup[0])
              ){
                return -1
            }
        }

        while (i < this.linearr.length && line.coef > this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i])! <= this.secup[i+1]
            && line.intersectionx(this.linearr[i])! >= this.secup[i]) {
                return i;
            }
            i++;
        }
        return -2;
    }

    findcrossrevalt(line: Line): number {
        let i = this.linearr.length - 1;
        if(this.secup[this.secup.length-1]==maxsafevalue){
        if (line.coef < this.linearr[i].coef) {
            return this.linearr.length;
        }
        if (line.coef == this.linearr[i].coef && line.move > this.linearr[i].move) {
            return this.linearr.length;
        }
        }else{
            console.log("findcrossrevalt")
            console.log(line.funct(this.secup[this.secup.length-1]))
            console.log(this.linearr[this.linearr.length-1].funct(this.secup[this.secup.length-1]))
            if(line.funct(this.secup[this.secup.length-1])<=
                this.linearr[this.linearr.length-1].funct(this.secup[this.secup.length-1])
              ){
                return this.linearr.length
            }
        }
        while (i >= 0 && line.coef > this.linearr[i].coef) {
            if (line.intersectionx(this.linearr[i])! <= this.secup[i+1]
            && line.intersectionx(this.linearr[i])! >= this.secup[i]) {
                return i;
            }
            i--;
        }
        return -2;
    }

    linecrossing(line: Line): Pair<number, number> {
        if (this.linearr.length == 0) {
            return new Pair(-1,0);
        }
        let p1: number;
        let p2: number;
        if (this.b) {
            p1 = this.findcrossalt(line);
            if (p1 == -2) {console.log(`1p1:${p1}`); return new Pair(-2, -2); }
            p2 = this.findcrossrev(line);
            if (p2 == -2) {console.log(`1p1,p2:${p1} ${p2}`); return new Pair(-2, -2); }
        } else {
            p1 = this.findcross(line);
            
            if (p1 == -2) {console.log(`2p1:${p1}`); return new Pair(-2, -2); }
            p2 = this.findcrossrevalt(line);
            if (p2 == -2) {console.log(`2p1,p2:${p1} ${p2}`); return new Pair(-2, -2); }
        }
        console.log(`p1,p2:${p1} ${p2}`)
        if (p2 - p1 < 1) { console.log("ERROR p1-p2"); }
        return new Pair(p1, p2);
    }

    strprint(): string {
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

    cut(line: Line): number | undefined {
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
        this.secup.splice(0, index + 1, intersect!);
        this.linearr.splice(0, index);
        return intersect;
    }

    cutrev(line: Line): number | undefined {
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
        this.secup.splice(index + 1, this.secup.length - index, intersect!);
        this.linearr.splice(index + 1, this.linearr.length - index);
        return intersect;
    }

    cutalt(line: Line): number | undefined {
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
        this.secup.splice(0, index + 1, intersect!);
        this.linearr.splice(0, index);
        return intersect;
    }

    cutrevalt(line: Line): number | undefined {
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
        this.secup.splice(index + 1, this.secup.length - index, intersect!);
        this.linearr.splice(index + 1, this.linearr.length - index);
        return intersect;
    }

    sqlongestdistancesecarr(max:number=0):number{
        if(this.linearr.length>0){
        for(let i=0;i<this.secup.length-1;i++){
            for(let j=i+1;j<this.secup.length;j++){
                max=Math.max(max,
                    sqdistance(new Pair(this.secup[i],this.linearr[i].funct(this.secup[i])),
                               new Pair(this.secup[j],this.linearr[j-1].funct(this.secup[j])))
                            )
            }
        }
        }
        return max;
    }
}

export class Fig {
    arrup: Secarr;
    arrdown: Secarr;
    intersectup: number;
    intersectdown: number;

    constructor(linearray: Line[] = []) {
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

    spicingup(coordpair: Pair<number,number>, line: Line): void {
        if (compare(coordpair,new Pair(-2,-2))) { return; }
        const p1 = coordpair.first;
        const p2 = coordpair.second;
        const counter = p2 - p1 - 1;
        if (counter < 0) { console.log("something went very wrong in linefinder"); }
        let inter1: number | undefined;
        let inter2: number | undefined;
        console.log(`p1: ${p1}`);
        if (p1 != -1) {
            console.log("normal1");
            inter1 = line.intersectionx(this.arrup.linearr[p1]);
        } else {
            console.log("strange1");
            inter1 = this.arrdown.cut(line);
            this.intersectup = inter1!;
        }
        console.log(`inter1:${inter1}`);
        if (p2 != this.arrup.linearr.length) {
            console.log("normal2");
            inter2 = line.intersectionx(this.arrup.linearr[p2]);
        } else {
            console.log("strange2");
            inter2 = this.arrdown.cutrev(line);
            this.intersectdown = inter2!;
        }

        console.log(`inter2:${inter2}`);
        if (inter1 != inter2) {
            // array != 0 is always true; cast only satisfies the type checker
            if ((this.arrup.linearr as unknown) != 0) {
                this.arrup.secup.splice(p1 + 1, counter + 1, inter1!, inter2!);
            } else {
                this.arrup.secup[0] = inter1!;
                this.arrup.secup[1] = inter2!;
            }
            this.arrup.linearr.splice(p1 + 1, counter, line);
        }
    }

    spicingdown(coordpair: Pair<number,number>, line: Line): void {
        if (compare(coordpair,new Pair(-2,-2))) { return; }
        const p1 = coordpair.first;
        const p2 = coordpair.second;
        const counter = p2 - p1 - 1;
        let inter1: number | undefined;
        let inter2: number | undefined;
        if (p1 != -1) {
            inter1 = line.intersectionx(this.arrdown.linearr[p1]);
        } else {
            inter1 = this.arrup.cutalt(line);
            this.intersectup = inter1!;
        }
        if (p2 != this.arrdown.linearr.length) {
            inter2 = line.intersectionx(this.arrdown.linearr[p2]);
        } else {
            inter2 = this.arrup.cutrevalt(line);
            this.intersectdown = inter2!;
        }
        if (inter1 != inter2) {//this.intersectup
            if ((this.arrdown.linearr as unknown) != 0) {
                this.arrdown.secup.splice(p1 + 1, counter + 1, inter1!, inter2!);
            } else {
                this.arrdown.secup[0] = inter1!;
                this.arrdown.secup[1] = inter2!;
            }
            this.arrdown.linearr.splice(p1 + 1, counter, line);
        }
    }

    addlinef(line: Line): void {
        if (line.move > 0) {
            this.spicingup(this.arrup.linecrossing(line), line);
        } else if (line.move < 0) {
            this.spicingdown(this.arrdown.linecrossing(line), line);
        } else {
            console.log(`move 0 ERROR`);
        }
    }
    checkisnotinifinte():boolean{
        return maxsafevalue==this.intersectdown||-maxsafevalue==this.intersectup
    }
    longestdistance(max:number=0):number{
        max=this.arrup.sqlongestdistancesecarr(max)
        console.log(`max:${max}`)
        max=this.arrdown.sqlongestdistancesecarr(max)
        console.log(`max:${max}`)
        for(let i=1;i<this.arrup.secup.length-1;i++){
            for(let j=1;j<this.arrdown.secup.length-1;j++){
                max=Math.max(max,
                    sqdistance(new Pair(this.arrup.secup[i],this.arrup.linearr[i].funct(this.arrup.secup[i])),
                               new Pair(this.arrdown.secup[j],this.arrdown.linearr[j].funct(this.arrdown.secup[j])))
                            )
            }
        }
        console.log(`max:${max}`)
        for(let i=1;i<this.arrdown.secup.length-1;i++){
            for(let j=1;j<this.arrup.secup.length-1;j++){
                max=Math.max(max,
                    sqdistance(new Pair(this.arrdown.secup[i],this.arrdown.linearr[i].funct(this.arrdown.secup[i])),
                               new Pair(this.arrup.secup[j],this.arrup.linearr[j].funct(this.arrup.secup[j])))
                            )
            }
        }
        console.log(`max:${max}`)
        return Math.sqrt(max)
    }

    strprint(): string {
        let a = "ARRUP:\n\n";
        a += this.arrup.strprint();
        a += "\n\n ARRDOWN:\n\n";
        a += this.arrdown.strprint();
        return a;
    }
}

export class Canvas {
    canvas: HTMLCanvasElement;
    fig: Fig;
    renderscale: number;
    offsety: number;
    offsetx: number;

    constructor(
        canvas: HTMLCanvasElement,
        renderscale = 1,
        offsetx = canvas.width / 2,
        offsety = canvas.height / 2,
    ) {
        this.canvas = canvas;
        this.renderscale = renderscale;
        this.offsetx = offsetx;
        this.offsety = offsety;
        this.fig = new Fig();
    }

    drawline(line: Line, lim1?: number | null, lim2?: number | null): void {
        const ctx = this.canvas.getContext("2d")!;
        const canvasy1 = -this.offsety / this.renderscale;
        const canvasy2 = (this.canvas.height - this.offsety) / this.renderscale;
        const y1 = (lim1 == null ? canvasy1 : Math.max(canvasy1, lim1));
        const y2 = (lim2 == null ? canvasy2 : Math.min(canvasy2, lim2));

        if (y1 > y2) return;

        const x1 = -y1 / line.coef - line.move / line.coef;
        const x2 = -y2 / line.coef - line.move / line.coef;
        ctx.beginPath();
        ctx.moveTo(
            this.offsetx + x1 * this.renderscale,
            this.offsety + y1 * this.renderscale,
        );
        ctx.lineTo(
            this.offsetx + x2 * this.renderscale,
            this.offsety + y2 * this.renderscale,
        );

        ctx.stroke();
    }

    renderlines(): void {
        const context = this.canvas.getContext("2d")!;
        const clone = this.fig;
        for (let i = 0; i < clone.arrup.linearr.length; i++) {
            context.strokeStyle = "blue";
            context.lineWidth = 2;
            const templine1=clone.arrup.linearr[i]
            this.drawline(templine1.rotated(), clone.arrup.secup[i], clone.arrup.secup[i + 1]);
        }
        for (let i = 0; i < clone.arrdown.linearr.length; i++) {
            context.strokeStyle = "yellow";
            context.lineWidth = 2;
            const templine2=clone.arrdown.linearr[i]
            this.drawline(templine2.rotated(), clone.arrdown.secup[i], clone.arrdown.secup[i + 1]);
        }
    }

    renderbreakpoints(): void {
        const context = this.canvas.getContext("2d")!;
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

    figtocanvasline(figlines: Line[]): void {
        this.fig = new Fig();
        for (const line of figlines) {
            this.fig.addlinef(line);
        }
        this.figtocanvas();
    }

    figtocanvas(): void {
        const step = 1 / this.renderscale;
        const context = this.canvas.getContext("2d")!;
        const imageData = context.createImageData(this.canvas.height, this.canvas.width);
        const dis2 = imageData.data;
        let ittup = 0;
        let ittdown = 0;
        const ibase = Math.floor(Math.max(0, (this.fig.intersectup * this.renderscale + this.offsety)));
        let currenti = -(this.offsety - ibase) / this.renderscale;
        let track = ibase * this.canvas.height * 4;
        let startj: number;
        let endj: number;
        for (let i = ibase; i < Math.min(this.canvas.height, this.fig.intersectdown * this.renderscale + this.offsety); i++) {

            while (this.fig.arrup.secup[ittup + 1] < currenti) {
                ittup++;
            }
            while (this.fig.arrdown.secup[ittdown + 1] < currenti) {
                ittdown++;
            }
            if (this.fig.arrup.linearr.length != 0) {
                endj = Math.min(this.canvas.width, Math.floor(this.fig.arrup.linearr[ittup].funct(currenti) * this.renderscale) + this.offsetx);
            } else {
                endj = this.canvas.width;
            }

            if (this.fig.arrdown.linearr.length != 0) {
                startj = Math.max(0, Math.floor(this.fig.arrdown.linearr[ittdown].funct(currenti) * this.renderscale) + this.offsetx);
            } else {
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
            } else {
                track += this.canvas.width * 4;
            }
            currenti += step;
        }
        context.putImageData(imageData, 0, 0);
    }
}
class Point{
    ax: number;
    ay: number;
    minangle: Line;
    maxangle: Line;
    constructor(ax:number,
        ay:number, 
        minangle: Line=undefined as unknown as Line,
        maxangle: Line=undefined as unknown as Line){
        this.ax=ax
        this.ay=ay;
        this.minangle=minangle;
        this.maxangle=maxangle;
    }
}



export class ReflectCan extends Canvas{
    framerate:number=60
    speedpersec:number=1
    createbuckets: CircularBuffer<Point[]>=undefined as unknown as CircularBuffer<Point[]>;
    deletebuckets: CircularBuffer<Point[]>=undefined as unknown as CircularBuffer<Point[]>;
    
    constructor(
        canvas: HTMLCanvasElement,
        renderscale = 1,
        speedpersec=1,
        framerate=60,
        offsetx = canvas.width / 2,
        offsety = canvas.height / 2,
    ) {
        super(canvas,renderscale,offsetx,offsety)
        this.speedpersec=speedpersec
        this.framerate=framerate
    }

    addincreatebuckets(a:Point,
                        index:number,
                        whatarr:boolean,
                        point1:Pair<number,number>=null as unknown as Pair<number,number>, 
                        point2:Pair<number,number>=null as unknown as Pair<number,number>
                    ):void{
        let limit:Pair<number,number>=undefined as unknown as Pair<number,number>;
        let line:Line=undefined as unknown as Line;
        if(whatarr){
            //whatarr is true as this.b, so downarr
            limit=new Pair(this.fig.arrdown.secup[index],this.fig.arrdown.secup[index+1]);
            line=this.fig.arrdown.linearr[index]
        }else{
            limit=new Pair(this.fig.arrup.secup[index],this.fig.arrup.secup[index+1]);
            line=this.fig.arrup.linearr[index]
        }
        if(point1==null){
            point1=new Pair(limit.first,line.funct(limit.first))
        }
        if(point2==null){
            point2=new Pair(limit.second,line.funct(limit.second))
        }

        if(whatarr){
            
        }else{

        }
        
    }


    compile():void{
        this.deletebuckets
        =new CircularBuffer<Point[]>(
            this.fig.longestdistance()*
            this.framerate/this.speedpersec
        )
        this.createbuckets
        =new CircularBuffer<Point[]>(
            this.fig.longestdistance()*
            this.framerate/this.speedpersec
        )
    } 
    pushreflections(a:Point):void{
        if(a.maxangle==undefined||a.minangle==undefined){
            console.log("error")
        }

        //wokr both if inside
        
        if(a.ax>this.fig.intersectup){
            let uppair:Pair<number,number>=new Pair(this.fig.arrup.linearr.length,this.fig.arrup.linearr.length);
            let downpair:Pair<number,number>=new Pair(this.fig.arrdown.linearr.length,this.fig.arrdown.linearr.length);
            if(a.maxangle.funct(this.fig.intersectdown)>0){
                uppair.first=this.fig.arrup.findcrossrev(a.maxangle);
                if(uppair.first==-2){
                    console.log("possibly error")
                }
            }else{
                downpair.first=-this.fig.arrdown.findcrossrevalt(a.maxangle);
                if(downpair.first==-2){
                    console.log("possibly error")
                }
            }

            if(a.minangle.funct(this.fig.intersectdown)>0){
                uppair.second=this.fig.arrup.findcrossrev(a.minangle);
                if(uppair.second==-2){
                    console.log("possibly error")
                }
            }else{
                downpair.second=-this.fig.arrdown.findcrossrevalt(a.minangle);
                if(downpair.second==-2){
                    console.log("possibly error")
                }
            }

            firstpart:{
                if(uppair.first!=this.fig.arrup.linearr.length && uppair.second!=this.fig.arrup.linearr.length){
                    break firstpart;
                }
                if(uppair.first==uppair.second){
                    /*this.createbuckets.atg().push(
                        new Point()
                    )*/
                    break firstpart;
                }else{
                    this.createbuckets
                    if(uppair.second!=this.fig.arrup.linearr.length){
                        this.createbuckets
                    }
                }
            
                for(let i=uppair.first+1;i<uppair.second;i++){
                    this.createbuckets
                }
            }




            if(a.minangle.funct(this.fig.intersectdown)>0){
                uppair.second=this.fig.arrup.findcrossrev(a.minangle);
                if(uppair.second==-2){
                    console.log("possibly error")
                }
            }else{
                downpair.second=-this.fig.arrdown.findcrossrevalt(a.minangle);
                if(downpair.second==-2){
                    console.log("possibly error")
                }
            }
            if(uppair.first!=this.fig.arrup.linearr.length && uppair.second!=this.fig.arrup.linearr.length){
                //break firstpart;
            }
            if(uppair.first==uppair.second){
                /*this.createbuckets.atg().push(
                    new Point()
                )*/
                //break firstpart;
            }else{
                this.createbuckets
                if(uppair.second!=this.fig.arrup.linearr.length){
                    this.createbuckets
                }
            }

            for(let i=downpair.first+1;i<downpair.second;i++){
                this.createbuckets
            }

        }
        


        if(a.ax<this.fig.intersectdown){
            if(a.maxangle.funct(this.fig.intersectup)>0){
                this.fig.arrup.findcrossalt(a.maxangle);
            }else{
                this.fig.arrdown.findcross(a.maxangle);
            }

            if(a.minangle.funct(this.fig.intersectup)>0){
                this.fig.arrup.findcrossalt(a.minangle);
            }else{
                this.fig.arrdown.findcross(a.minangle);
            }
        }
        
    }

    tick():void{
        let zeroindex=this.createbuckets.getindex(0);
        for(let a of this.createbuckets.data[zeroindex]){
            this.pushreflections(a)
        }
        this.deletebuckets.push_noupdate(this.createbuckets.atg(0))
        this.createbuckets.push_noupdate([])

    }
}
