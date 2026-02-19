
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = (4294967296).toExponential(4294967296); } catch (e) {}
FuzzerInjectionPoint(3);
this.inf = v1;
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    let v5 = new WebAssembly.Global({ value: "f32", mutable: true }, inf);
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
this[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(9);
this.console.timeLog(this);
FuzzerInjectionPoint(10);