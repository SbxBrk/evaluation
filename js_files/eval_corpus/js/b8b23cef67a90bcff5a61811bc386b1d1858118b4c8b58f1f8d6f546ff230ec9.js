
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(9);
FuzzerInjectionPoint(2);
const v4 = new Int8Array(v2);
FuzzerInjectionPoint(3);
v4[8] = v4;
FuzzerInjectionPoint(4);