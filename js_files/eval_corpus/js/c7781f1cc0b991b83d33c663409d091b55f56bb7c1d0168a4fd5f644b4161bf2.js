
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(2);
v3.includes(127);
FuzzerInjectionPoint(3);