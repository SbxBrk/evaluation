
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 196 != 196;
FuzzerInjectionPoint(2);
const v4 = new Float64Array(2960);
FuzzerInjectionPoint(3);
v4.fill(v1);
FuzzerInjectionPoint(4);