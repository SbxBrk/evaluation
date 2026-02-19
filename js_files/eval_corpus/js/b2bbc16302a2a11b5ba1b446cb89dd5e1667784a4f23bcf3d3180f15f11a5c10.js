
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { ("c").localeCompare(-9007199254740991n, null); } catch (e) {}
FuzzerInjectionPoint(2);