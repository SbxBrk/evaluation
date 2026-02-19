
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(491);
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(v3);
FuzzerInjectionPoint(3);
v5.includes(8);
FuzzerInjectionPoint(4);