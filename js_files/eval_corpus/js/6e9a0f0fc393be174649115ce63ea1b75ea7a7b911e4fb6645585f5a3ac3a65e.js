
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(255n << 255n) >> 255n;
FuzzerInjectionPoint(2);