
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigInt.asUintN(257, 4n);
FuzzerInjectionPoint(2);