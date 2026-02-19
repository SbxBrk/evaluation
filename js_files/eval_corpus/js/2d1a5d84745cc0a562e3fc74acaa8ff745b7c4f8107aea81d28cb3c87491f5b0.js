
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(234);
FuzzerInjectionPoint(2);
v3.includes(1e-15);
FuzzerInjectionPoint(3);