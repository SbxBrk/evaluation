
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(3936);
FuzzerInjectionPoint(2);
const v5 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
new Uint32Array(v5);
FuzzerInjectionPoint(4);