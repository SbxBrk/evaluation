
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[53] = -4294967296;
FuzzerInjectionPoint(3);
Int16Array.from(v2);
FuzzerInjectionPoint(4);