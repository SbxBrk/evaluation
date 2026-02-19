
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(4294967296);
FuzzerInjectionPoint(2);
v2[4294967295];
FuzzerInjectionPoint(3);