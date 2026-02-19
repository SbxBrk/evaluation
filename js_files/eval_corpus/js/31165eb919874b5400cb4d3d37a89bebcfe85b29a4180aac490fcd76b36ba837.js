
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(3822);
FuzzerInjectionPoint(2);
v2[400] = v2;
FuzzerInjectionPoint(3);
Int32Array.from(v2);
FuzzerInjectionPoint(4);