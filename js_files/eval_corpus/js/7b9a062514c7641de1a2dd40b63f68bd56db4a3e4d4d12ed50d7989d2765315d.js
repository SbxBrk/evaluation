
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
("-2")[v3];
FuzzerInjectionPoint(3);
try { v3.localeCompare(1611098133, v3); } catch (e) {}
FuzzerInjectionPoint(4);