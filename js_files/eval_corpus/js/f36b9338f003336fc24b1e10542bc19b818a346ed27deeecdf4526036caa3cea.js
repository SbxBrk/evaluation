
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
v2.execution = 5;
FuzzerInjectionPoint(3);
gc(v2);
FuzzerInjectionPoint(4);