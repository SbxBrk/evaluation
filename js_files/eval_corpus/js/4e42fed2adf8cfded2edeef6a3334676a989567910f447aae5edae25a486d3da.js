
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
this[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
this.console.timeLog(this);
FuzzerInjectionPoint(7);