
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(2);
v3.indexOf(16);
FuzzerInjectionPoint(3);