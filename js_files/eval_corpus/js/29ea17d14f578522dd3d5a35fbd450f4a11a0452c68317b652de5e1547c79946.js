
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(11);
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(3);
v5.join(v2).includes(v5);
FuzzerInjectionPoint(4);