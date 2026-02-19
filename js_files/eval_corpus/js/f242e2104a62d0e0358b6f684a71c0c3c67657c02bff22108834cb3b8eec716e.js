
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(-1).constructor.parseInt(-1, 4);
FuzzerInjectionPoint(2);