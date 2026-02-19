
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(8);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
new Float32Array(v5);
FuzzerInjectionPoint(4);