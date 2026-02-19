
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(512);
FuzzerInjectionPoint(2);
Map.groupBy(v2, Symbol);
FuzzerInjectionPoint(3);