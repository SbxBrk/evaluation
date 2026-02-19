
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
try { JSON.parse(v0, Float64Array); } catch (e) {}
FuzzerInjectionPoint(3);