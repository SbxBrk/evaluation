
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return "zS";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Int32Array, "unit", { enumerable: true, get: f3 });
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(7);
} catch(e6) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);