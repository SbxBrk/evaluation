
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(this, "inf", { writable: true, value: this });
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    let v3 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
this[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
this.console.timeLog(this);
FuzzerInjectionPoint(8);