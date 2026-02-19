
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
const v2 = v1.keys();
FuzzerInjectionPoint(3);
v2.f = v2;
FuzzerInjectionPoint(4);