
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(128);
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(779);
FuzzerInjectionPoint(3);
v5.join(v3).includes(v5);
FuzzerInjectionPoint(4);