
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.isFrozen(("pop").__proto__);
FuzzerInjectionPoint(2);