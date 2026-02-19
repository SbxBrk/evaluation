
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = { ...v0 };
FuzzerInjectionPoint(3);
const v2 = {};
FuzzerInjectionPoint(4);
v2.constructor.assign(v2, v2);
FuzzerInjectionPoint(5);