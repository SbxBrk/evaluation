
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(16);
FuzzerInjectionPoint(2);
v3[1] ^= 65535;
FuzzerInjectionPoint(3);