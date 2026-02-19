
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { ("g").localeCompare("38559", "-8"); } catch (e) {}
FuzzerInjectionPoint(2);