
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().performance.measure;
FuzzerInjectionPoint(2);
try { v4("bigint", false); } catch (e) {}
FuzzerInjectionPoint(3);