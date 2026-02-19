
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(12);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(3);
const v7 = new Int32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v2);
FuzzerInjectionPoint(5);