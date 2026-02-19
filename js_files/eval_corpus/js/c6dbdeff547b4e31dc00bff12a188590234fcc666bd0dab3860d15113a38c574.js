
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(3);
FuzzerInjectionPoint(2);
v2.indexOf(3);
FuzzerInjectionPoint(3);