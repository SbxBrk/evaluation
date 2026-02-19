
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v2 = new Uint16Array();
FuzzerInjectionPoint(3);
v2[v0];
FuzzerInjectionPoint(4);