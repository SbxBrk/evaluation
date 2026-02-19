
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigInt.asUintN(2682, BigInt(-1.7976931348623157e+308));
FuzzerInjectionPoint(2);