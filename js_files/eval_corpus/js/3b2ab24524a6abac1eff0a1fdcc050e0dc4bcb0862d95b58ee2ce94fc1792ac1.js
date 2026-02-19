
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-14,128,255,-928839771,-2147483648,256,255,18080,-8215,-152999676];
FuzzerInjectionPoint(2);
v0[3] = String.fromCodePoint(65536);
FuzzerInjectionPoint(3);
JSON.stringify(v0);
FuzzerInjectionPoint(4);