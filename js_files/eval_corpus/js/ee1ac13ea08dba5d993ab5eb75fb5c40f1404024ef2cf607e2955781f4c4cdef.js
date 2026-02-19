
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(1889);
FuzzerInjectionPoint(2);
new Int32Array(v3);
FuzzerInjectionPoint(3);