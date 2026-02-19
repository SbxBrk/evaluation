
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(58);
FuzzerInjectionPoint(2);
delete v2[1];
FuzzerInjectionPoint(3);