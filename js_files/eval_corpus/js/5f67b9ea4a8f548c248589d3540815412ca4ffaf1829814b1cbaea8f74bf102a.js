
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(2914);
FuzzerInjectionPoint(2);
v2[640] = 2914;
FuzzerInjectionPoint(3);
Int8Array.from(v2);
FuzzerInjectionPoint(4);