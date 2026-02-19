
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v2 = v1.performance;
FuzzerInjectionPoint(3);
v2.now(v2, constructor, v1, constructor);
FuzzerInjectionPoint(4);