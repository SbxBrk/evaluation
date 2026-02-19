
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[103] = -0.0;
FuzzerInjectionPoint(3);
const v5 = new Float32Array(v2);
FuzzerInjectionPoint(4);
v5.toSorted();
FuzzerInjectionPoint(5);