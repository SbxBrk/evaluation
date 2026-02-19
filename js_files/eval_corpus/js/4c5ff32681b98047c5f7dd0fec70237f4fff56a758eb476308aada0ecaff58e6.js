
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(2147483647);
FuzzerInjectionPoint(2);
try { JSON.stringify(v2); } catch (e) {}
FuzzerInjectionPoint(3);