
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = v0.constructor;
FuzzerInjectionPoint(3);
v1.defineProperty(v1, v0, v1);
FuzzerInjectionPoint(4);