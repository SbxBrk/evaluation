
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(16);
FuzzerInjectionPoint(2);
const v5 = new Float64Array(v4);
FuzzerInjectionPoint(3);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(4);
v6.set(v5);
FuzzerInjectionPoint(5);