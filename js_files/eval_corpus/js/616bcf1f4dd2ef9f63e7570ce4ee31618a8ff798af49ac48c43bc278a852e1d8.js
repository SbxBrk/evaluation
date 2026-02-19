
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -32750n >> -32750n;
FuzzerInjectionPoint(2);
(v1 * v1) % v1;
FuzzerInjectionPoint(3);