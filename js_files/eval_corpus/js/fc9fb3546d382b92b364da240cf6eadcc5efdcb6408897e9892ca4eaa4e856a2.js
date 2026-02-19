
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array);
FuzzerInjectionPoint(2);
new Int32Array(v1);
FuzzerInjectionPoint(3);