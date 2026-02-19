
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v11 = -44881n >> -44881n;
FuzzerInjectionPoint(2);
const v12 = v11 * v11;
FuzzerInjectionPoint(3);
((v12 * v12) * v12) % v11;
FuzzerInjectionPoint(4);