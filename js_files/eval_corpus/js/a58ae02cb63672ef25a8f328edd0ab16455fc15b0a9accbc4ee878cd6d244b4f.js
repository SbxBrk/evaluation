
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(1024);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(v3, Float32Array, 197);
FuzzerInjectionPoint(3);
const v7 = new Int16Array(v3);
FuzzerInjectionPoint(4);
v7.set(v5);
FuzzerInjectionPoint(5);