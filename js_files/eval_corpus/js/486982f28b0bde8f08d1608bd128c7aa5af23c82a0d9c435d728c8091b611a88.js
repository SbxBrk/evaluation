
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [23038];
FuzzerInjectionPoint(2);
const v3 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(3);
const v5 = new Float32Array(v3);
FuzzerInjectionPoint(4);
v5.set(v0);
FuzzerInjectionPoint(5);