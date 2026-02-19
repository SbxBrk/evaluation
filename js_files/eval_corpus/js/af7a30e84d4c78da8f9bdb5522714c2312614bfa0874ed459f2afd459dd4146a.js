
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0[1743] = v0;
FuzzerInjectionPoint(3);
v0.length = 127;
FuzzerInjectionPoint(4);
const v2 = { ...v0 };
FuzzerInjectionPoint(5);