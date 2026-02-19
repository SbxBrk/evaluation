
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    let v1 = new WebAssembly.Global({ value: "f64", mutable: false }, 210348.82822756632);
FuzzerInjectionPoint(3);
    ((-1073741824 & BigUint64Array) & v1).max();
FuzzerInjectionPoint(4);
} catch(e6) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);