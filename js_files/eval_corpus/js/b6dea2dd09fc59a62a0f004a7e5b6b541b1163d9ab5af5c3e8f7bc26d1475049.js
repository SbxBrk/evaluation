
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(4096);
FuzzerInjectionPoint(2);
new Int8Array(v2);
FuzzerInjectionPoint(3);