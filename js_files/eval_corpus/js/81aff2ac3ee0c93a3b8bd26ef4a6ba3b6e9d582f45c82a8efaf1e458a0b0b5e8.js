
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(127);
FuzzerInjectionPoint(2);
v2[0] = v2;
FuzzerInjectionPoint(3);
v2[1] = v2;
FuzzerInjectionPoint(4);
v2.toSorted();
FuzzerInjectionPoint(5);