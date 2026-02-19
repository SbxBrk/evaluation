
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = 9007199254740991 / 5.0;
FuzzerInjectionPoint(2);
const v5 = new Int8Array();
FuzzerInjectionPoint(3);
v5[v3] >>= Math;
FuzzerInjectionPoint(4);