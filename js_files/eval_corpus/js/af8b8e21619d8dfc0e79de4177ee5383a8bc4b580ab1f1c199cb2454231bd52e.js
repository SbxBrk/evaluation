
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(256);
FuzzerInjectionPoint(2);
v2[149] = v2;
FuzzerInjectionPoint(3);
Uint8Array.from(v2);
FuzzerInjectionPoint(4);