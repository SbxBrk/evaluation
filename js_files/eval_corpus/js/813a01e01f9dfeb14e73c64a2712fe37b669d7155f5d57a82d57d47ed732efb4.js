
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
({}).constructor.isFrozen(undefined);
FuzzerInjectionPoint(2);