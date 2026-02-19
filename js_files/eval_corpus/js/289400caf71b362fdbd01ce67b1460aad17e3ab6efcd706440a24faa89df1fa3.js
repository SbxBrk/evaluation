
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new Date(-26360n); } catch (e) {}
FuzzerInjectionPoint(2);