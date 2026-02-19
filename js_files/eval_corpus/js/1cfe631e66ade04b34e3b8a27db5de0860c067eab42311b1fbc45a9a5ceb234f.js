
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-10];
FuzzerInjectionPoint(2);
v1[1] = 1073741824;
FuzzerInjectionPoint(3);
v1.length = 5;
FuzzerInjectionPoint(4);
const v5 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(5);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(6);
v7.set(v1);
FuzzerInjectionPoint(7);