
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(64n ** 64n).toString(16);
FuzzerInjectionPoint(2);