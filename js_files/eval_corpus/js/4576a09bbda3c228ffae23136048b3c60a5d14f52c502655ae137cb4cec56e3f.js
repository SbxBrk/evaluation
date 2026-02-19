
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array([-39424,4294967297,-9007199254740991,-11,-21481]);
FuzzerInjectionPoint(2);
v2[4];
FuzzerInjectionPoint(3);