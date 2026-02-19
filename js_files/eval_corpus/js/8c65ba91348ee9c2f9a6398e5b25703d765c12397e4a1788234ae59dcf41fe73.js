
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(129);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(3984);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);