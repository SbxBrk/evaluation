
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(1535);
FuzzerInjectionPoint(2);
new Float64Array(v3);
FuzzerInjectionPoint(3);