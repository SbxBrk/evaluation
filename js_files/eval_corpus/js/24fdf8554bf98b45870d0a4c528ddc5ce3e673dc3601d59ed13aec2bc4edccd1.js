
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().performance;
FuzzerInjectionPoint(2);
v2.measureMemory(v2, v2);
FuzzerInjectionPoint(3);