
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
const v2 = v1.constructor;
FuzzerInjectionPoint(3);
v2.writable = 11;
FuzzerInjectionPoint(4);
v2.defineProperty(v2, v1, v2);
FuzzerInjectionPoint(5);