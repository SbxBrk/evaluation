
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigInt.asUintN(10, -4873n);
FuzzerInjectionPoint(2);