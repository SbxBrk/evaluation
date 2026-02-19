
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v3 = Symbol.iterator;
FuzzerInjectionPoint(3);
v1[v3] = v3;
FuzzerInjectionPoint(4);