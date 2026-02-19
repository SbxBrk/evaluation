
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1095);
FuzzerInjectionPoint(2);
v2.toSorted();
FuzzerInjectionPoint(3);