
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.seal(Array);
FuzzerInjectionPoint(2);
Object.freeze(Array);
FuzzerInjectionPoint(3);