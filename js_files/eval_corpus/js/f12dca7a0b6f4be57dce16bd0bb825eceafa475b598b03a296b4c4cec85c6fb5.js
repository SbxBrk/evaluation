
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 1000000000000.0 ^ 1000000000000.0;
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(4);
FuzzerInjectionPoint(3);
v4.includes(v1);
FuzzerInjectionPoint(4);