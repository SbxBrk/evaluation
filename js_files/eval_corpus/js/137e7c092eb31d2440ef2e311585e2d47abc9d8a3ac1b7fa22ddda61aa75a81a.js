
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(32).constructor.parseInt(-9223372036854775807, 32);
FuzzerInjectionPoint(2);