
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new Date(14, -3.0, 0n); } catch (e) {}
FuzzerInjectionPoint(2);