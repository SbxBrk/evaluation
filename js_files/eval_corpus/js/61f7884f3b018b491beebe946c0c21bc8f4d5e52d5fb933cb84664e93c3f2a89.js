
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v3 = new Uint16Array(16);
FuzzerInjectionPoint(3);
v3.lastIndexOf(v0);
FuzzerInjectionPoint(4);