
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(6);
FuzzerInjectionPoint(2);
v2.indexOf(v2);
FuzzerInjectionPoint(3);