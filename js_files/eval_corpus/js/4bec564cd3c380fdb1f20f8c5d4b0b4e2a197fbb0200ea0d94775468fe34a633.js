
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.inf = -1.5593349669102953e+308;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    let v4 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
this[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(7);
this.console.timeLog(this);
FuzzerInjectionPoint(8);