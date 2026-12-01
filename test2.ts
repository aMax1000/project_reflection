import { Line, Secarr } from "./justapi.ts";

var e = new Secarr();
// @ts-expect-error Secarr has no addline; the call is kept from the original test
e.addline(new Line(2, 1));
console.log(e.strprint());
// @ts-expect-error Secarr has no addline; the call is kept from the original test
e.addline(new Line(1, 2));
console.log(e.strprint());
// @ts-expect-error Secarr has no addline; the call is kept from the original test
e.addline(new Line(1.5, 1));
console.log(e.strprint());
// @ts-expect-error Secarr has no addline; the call is kept from the original test
e.addline(new Line(3, 2));
console.log(e.strprint());

//e.addline(Line(-1,10))
//e.addline(Line(-2,20))
