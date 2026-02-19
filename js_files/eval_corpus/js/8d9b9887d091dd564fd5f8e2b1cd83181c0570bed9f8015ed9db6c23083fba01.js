
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
v2.flavor = 1.0;
FuzzerInjectionPoint(3);
gc(v2);
FuzzerInjectionPoint(4);