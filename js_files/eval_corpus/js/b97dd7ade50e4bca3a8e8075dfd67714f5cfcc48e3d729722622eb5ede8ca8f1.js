
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-280198581n];
FuzzerInjectionPoint(2);
try { new Int8Array(v1); } catch (e) {}
FuzzerInjectionPoint(3);