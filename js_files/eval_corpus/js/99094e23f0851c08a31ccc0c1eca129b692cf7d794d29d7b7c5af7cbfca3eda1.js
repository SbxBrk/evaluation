
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(2);
v2.indexOf(v2, 257);
FuzzerInjectionPoint(3);