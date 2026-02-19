
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(223);
FuzzerInjectionPoint(2);
v2.indexOf(223);
FuzzerInjectionPoint(3);