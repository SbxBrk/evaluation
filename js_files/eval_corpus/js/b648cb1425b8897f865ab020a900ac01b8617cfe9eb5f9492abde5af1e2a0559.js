
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(3127);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    new WeakMap(v3);
FuzzerInjectionPoint(4);
} catch(e5) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);