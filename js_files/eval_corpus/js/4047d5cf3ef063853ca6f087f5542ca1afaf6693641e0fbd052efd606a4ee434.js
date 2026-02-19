
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(9);
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(1000);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);