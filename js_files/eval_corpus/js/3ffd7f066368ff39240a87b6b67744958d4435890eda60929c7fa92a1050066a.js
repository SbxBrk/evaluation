
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 1e-15 + "268435456";
FuzzerInjectionPoint(2);
const v4 = new Float64Array(v2);
FuzzerInjectionPoint(3);
v4[v2];
FuzzerInjectionPoint(4);