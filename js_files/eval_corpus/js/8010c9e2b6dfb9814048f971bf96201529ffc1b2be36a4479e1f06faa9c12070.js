
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(112);
FuzzerInjectionPoint(2);
v2[95];
FuzzerInjectionPoint(3);