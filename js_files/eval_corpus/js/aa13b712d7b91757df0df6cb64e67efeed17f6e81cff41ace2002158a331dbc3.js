
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = a5;
FuzzerInjectionPoint(4);
    this.d = 536870887;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F3(8, 536870887);
FuzzerInjectionPoint(7);
new F3(536870887, 8);
FuzzerInjectionPoint(8);
new F3(8, -1659188730);
FuzzerInjectionPoint(9);
const v10 = /Qa{0,1}?/udg;
FuzzerInjectionPoint(10);
v10[16] = v10;
FuzzerInjectionPoint(11);
const v14 = new Uint32Array(3);
FuzzerInjectionPoint(12);
v14.indexOf(3, 1707003711);
FuzzerInjectionPoint(13);
/a\bc/vsy;
FuzzerInjectionPoint(14);
/[^123]fKmi/muy;
FuzzerInjectionPoint(15);
new Uint32Array(2985);
FuzzerInjectionPoint(16);
new Int8Array(8);
FuzzerInjectionPoint(17);
new BigUint64Array(16);
FuzzerInjectionPoint(18);
Object.defineProperty(this, "inf", { writable: true, value: this });
FuzzerInjectionPoint(19);
function f28(a29) {
FuzzerInjectionPoint(20);
    let v30 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(21);
    return a29;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
this[Symbol.toPrimitive] = f28;
FuzzerInjectionPoint(24);
this.console.timeLog(this);
FuzzerInjectionPoint(25);