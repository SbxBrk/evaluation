
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(2);
v3.indexOf(3.0, 257);
FuzzerInjectionPoint(3);