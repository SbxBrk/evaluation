
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
v2.c = 2.0;
FuzzerInjectionPoint(3);
const t2 = Object.seal(v2);
FuzzerInjectionPoint(4);
t2.c = 1e-15;
FuzzerInjectionPoint(5);