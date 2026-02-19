
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(160);
FuzzerInjectionPoint(2);
new Uint8Array(v2);
FuzzerInjectionPoint(3);