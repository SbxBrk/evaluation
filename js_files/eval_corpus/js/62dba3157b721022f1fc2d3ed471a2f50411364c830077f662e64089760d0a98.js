
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.species;
FuzzerInjectionPoint(2);
try { Symbol.for(v1); } catch (e) {}
FuzzerInjectionPoint(3);