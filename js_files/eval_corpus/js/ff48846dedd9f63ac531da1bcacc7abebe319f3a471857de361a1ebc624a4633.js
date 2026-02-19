
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(257);
FuzzerInjectionPoint(2);
v2[134] = v2;
FuzzerInjectionPoint(3);