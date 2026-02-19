
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
({}).constructor.create(BigInt64Array);
FuzzerInjectionPoint(2);