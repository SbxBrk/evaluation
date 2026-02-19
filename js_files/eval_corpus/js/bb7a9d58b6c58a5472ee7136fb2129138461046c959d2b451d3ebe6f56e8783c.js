
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { JSON.rawJSON("function"); } catch (e) {}
FuzzerInjectionPoint(2);