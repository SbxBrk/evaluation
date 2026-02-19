
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4096,4294967296];
FuzzerInjectionPoint(2);
v0[1] = v0;
FuzzerInjectionPoint(3);
new Uint16Array(v0);
FuzzerInjectionPoint(4);