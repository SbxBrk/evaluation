
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v2 = v1.add();
FuzzerInjectionPoint(3);
v2.symmetricDifference(v2);
FuzzerInjectionPoint(4);