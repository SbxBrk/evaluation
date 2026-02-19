
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 8 ** Uint16Array;
FuzzerInjectionPoint(2);
const v4 = new Uint16Array(2);
FuzzerInjectionPoint(3);
v4.indexOf(v2);
FuzzerInjectionPoint(4);