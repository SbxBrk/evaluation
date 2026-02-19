
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { BigInt64Array.constructor("with"); } catch (e) {}
FuzzerInjectionPoint(2);