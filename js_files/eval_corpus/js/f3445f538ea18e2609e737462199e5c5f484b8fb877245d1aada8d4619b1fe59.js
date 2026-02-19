
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(408);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(v3);
FuzzerInjectionPoint(3);
new Float64Array(v5);
FuzzerInjectionPoint(4);