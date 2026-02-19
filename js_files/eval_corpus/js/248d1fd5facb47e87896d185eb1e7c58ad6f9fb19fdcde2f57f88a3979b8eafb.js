
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { __proto__: null };
FuzzerInjectionPoint(2);
v1[256] = v1;
FuzzerInjectionPoint(3);