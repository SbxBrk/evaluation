
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(3970);
FuzzerInjectionPoint(2);
new Int8Array([v2,v2,3970]);
FuzzerInjectionPoint(3);