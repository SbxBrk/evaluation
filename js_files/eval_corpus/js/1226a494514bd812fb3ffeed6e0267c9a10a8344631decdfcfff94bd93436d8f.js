
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(2252);
FuzzerInjectionPoint(2);
v3.lastIndexOf(2);
FuzzerInjectionPoint(3);