
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { null.pop(null, null, null, null); } catch (e) {}
FuzzerInjectionPoint(2);