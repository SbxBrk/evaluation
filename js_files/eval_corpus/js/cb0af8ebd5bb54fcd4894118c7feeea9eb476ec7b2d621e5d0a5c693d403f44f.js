
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(1621);
FuzzerInjectionPoint(2);
v3[378] = -10;
FuzzerInjectionPoint(3);
v3.sort();
FuzzerInjectionPoint(4);