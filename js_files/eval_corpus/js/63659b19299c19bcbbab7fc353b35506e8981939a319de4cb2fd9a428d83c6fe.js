
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 127 >> 127;
FuzzerInjectionPoint(2);
Math.tan(v2);
FuzzerInjectionPoint(3);
Math.acos(!v2);
FuzzerInjectionPoint(4);