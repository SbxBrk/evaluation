
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try { a4.constructor(a2, a3, a4, f1, a2); } catch (e) {}
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1, f1, v0);
FuzzerInjectionPoint(7);