
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(41);
FuzzerInjectionPoint(2);
const v7 = new Uint32Array(v5, 0, 8);
FuzzerInjectionPoint(3);
new Uint16Array(v7);
FuzzerInjectionPoint(4);