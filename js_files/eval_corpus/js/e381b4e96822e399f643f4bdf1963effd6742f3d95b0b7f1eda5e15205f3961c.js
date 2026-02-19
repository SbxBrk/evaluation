
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(255);
FuzzerInjectionPoint(2);
v2[185] = v2;
FuzzerInjectionPoint(3);
new Uint32Array(v2);
FuzzerInjectionPoint(4);