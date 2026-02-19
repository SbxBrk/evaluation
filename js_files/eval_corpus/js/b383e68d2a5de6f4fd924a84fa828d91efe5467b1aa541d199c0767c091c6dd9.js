
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(16);
FuzzerInjectionPoint(2);
const v6 = new Float64Array(2);
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v6);
FuzzerInjectionPoint(5);