
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(113);
FuzzerInjectionPoint(2);
v2[33] = v2;
FuzzerInjectionPoint(3);
v2[4] = v2;
FuzzerInjectionPoint(4);
v2.toSorted();
FuzzerInjectionPoint(5);