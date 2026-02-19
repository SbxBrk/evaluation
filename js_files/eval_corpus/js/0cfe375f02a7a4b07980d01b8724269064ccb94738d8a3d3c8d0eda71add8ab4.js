
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
v0.constructor.assign(v0, v0);
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
const v4 = { ...v3 };
FuzzerInjectionPoint(5);