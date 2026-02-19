
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [23038];
FuzzerInjectionPoint(2);
v1[142] = -1000.0;
FuzzerInjectionPoint(3);
v1.length = 1;
FuzzerInjectionPoint(4);
const v5 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(5);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(6);
v7.set(v1);
FuzzerInjectionPoint(7);