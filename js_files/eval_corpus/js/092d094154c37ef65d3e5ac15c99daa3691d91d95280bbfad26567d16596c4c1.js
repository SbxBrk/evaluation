
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(644);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(3);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(4);
v2[1] = 644;
FuzzerInjectionPoint(5);
v7.set(v2);
FuzzerInjectionPoint(6);