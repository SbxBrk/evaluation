
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("unshift").constructor;
FuzzerInjectionPoint(2);
v1.raw(v1);
FuzzerInjectionPoint(3);