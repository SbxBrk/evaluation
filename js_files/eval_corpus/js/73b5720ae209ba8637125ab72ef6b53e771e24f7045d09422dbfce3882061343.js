
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
try { JSON.rawJSON(v0); } catch (e) {}
FuzzerInjectionPoint(3);