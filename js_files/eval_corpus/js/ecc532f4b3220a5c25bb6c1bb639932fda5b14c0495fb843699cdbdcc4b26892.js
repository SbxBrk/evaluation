
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(8);
FuzzerInjectionPoint(2);
v2.lastIndexOf(8);
FuzzerInjectionPoint(3);