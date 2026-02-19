
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date["parse"]([Date(-1000000000.0),-1000000000.0]);
FuzzerInjectionPoint(2);