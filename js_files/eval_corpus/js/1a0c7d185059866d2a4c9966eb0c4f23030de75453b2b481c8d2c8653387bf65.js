
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(3384);
FuzzerInjectionPoint(2);
v2[88] = v2;
FuzzerInjectionPoint(3);
Uint32Array.from(v2);
FuzzerInjectionPoint(4);