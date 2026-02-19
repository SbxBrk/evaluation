
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(2147483648n ** 257n).toString(11);
FuzzerInjectionPoint(2);