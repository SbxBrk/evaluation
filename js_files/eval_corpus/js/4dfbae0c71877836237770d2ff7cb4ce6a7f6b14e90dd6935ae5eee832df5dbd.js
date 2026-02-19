
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(7);
FuzzerInjectionPoint(2);
new Uint8ClampedArray(v2);
FuzzerInjectionPoint(3);