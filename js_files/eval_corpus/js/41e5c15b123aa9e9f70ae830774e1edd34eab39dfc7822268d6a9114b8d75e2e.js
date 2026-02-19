
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(125);
FuzzerInjectionPoint(2);
try { JSON.parse(v2); } catch (e) {}
FuzzerInjectionPoint(3);