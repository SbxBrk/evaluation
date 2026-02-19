
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -Infinity;
FuzzerInjectionPoint(2);
Math.atan2(v1, v1);
FuzzerInjectionPoint(3);