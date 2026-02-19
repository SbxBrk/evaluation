
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(128);
FuzzerInjectionPoint(2);
v2.includes(128);
FuzzerInjectionPoint(3);