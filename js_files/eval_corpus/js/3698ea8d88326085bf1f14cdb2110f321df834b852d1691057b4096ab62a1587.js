
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(this, "inf", { configurable: true, set: f1 });
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    let v5 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
this[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(10);
this.console.timeLog(this);
FuzzerInjectionPoint(11);