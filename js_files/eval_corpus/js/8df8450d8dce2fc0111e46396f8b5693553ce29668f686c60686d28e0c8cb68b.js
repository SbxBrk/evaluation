
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(16);
FuzzerInjectionPoint(2);
const v4 = new Float64Array(v2);
FuzzerInjectionPoint(3);
new Float32Array(v4);
FuzzerInjectionPoint(4);