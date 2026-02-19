
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(4096);
FuzzerInjectionPoint(2);
new Float32Array(v3);
FuzzerInjectionPoint(3);