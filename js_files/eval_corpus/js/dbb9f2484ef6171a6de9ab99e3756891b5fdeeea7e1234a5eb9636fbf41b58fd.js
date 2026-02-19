
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
v0.d = v0;
FuzzerInjectionPoint(3);
v0.constructor.getOwnPropertyNames(v0);
FuzzerInjectionPoint(4);