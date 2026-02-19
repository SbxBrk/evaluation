
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { (4294967296).toExponential(4294967296); } catch (e) {}
FuzzerInjectionPoint(2);