
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { JSON.stringify("o", constructor); } catch (e) {}
FuzzerInjectionPoint(2);