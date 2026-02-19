
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(13);
FuzzerInjectionPoint(2);
new Float32Array(v2);
FuzzerInjectionPoint(3);