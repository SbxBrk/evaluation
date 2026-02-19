
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Uint8ClampedArray(3515);
FuzzerInjectionPoint(3);
v3.includes(v0);
FuzzerInjectionPoint(4);