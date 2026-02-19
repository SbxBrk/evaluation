
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(14);
FuzzerInjectionPoint(2);
v2.toSorted();
FuzzerInjectionPoint(3);