
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (-Infinity).toLocaleString();
FuzzerInjectionPoint(2);
try { JSON.parse(v1); } catch (e) {}
FuzzerInjectionPoint(3);