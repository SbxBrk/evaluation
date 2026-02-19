
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(8);
FuzzerInjectionPoint(2);
new Int32Array(v2);
FuzzerInjectionPoint(3);