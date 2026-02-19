
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(13);
FuzzerInjectionPoint(2);
v2.unshift(v2);
FuzzerInjectionPoint(3);