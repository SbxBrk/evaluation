
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
try { v2.localeCompare(1611098133, v2); } catch (e) {}
FuzzerInjectionPoint(3);