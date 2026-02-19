
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(512n ** 512n).toString(11);
FuzzerInjectionPoint(2);