
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date["parse"]([Date(),0.0]);
FuzzerInjectionPoint(2);