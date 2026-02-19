
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(5);
FuzzerInjectionPoint(2);
const v5 = new Int8Array(v3);
FuzzerInjectionPoint(3);
Int32Array.from(v5);
FuzzerInjectionPoint(4);