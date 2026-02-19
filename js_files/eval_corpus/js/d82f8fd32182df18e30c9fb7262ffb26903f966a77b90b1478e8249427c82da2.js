
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().performance.measure;
FuzzerInjectionPoint(2);
try { v3(); } catch (e) {}
FuzzerInjectionPoint(3);