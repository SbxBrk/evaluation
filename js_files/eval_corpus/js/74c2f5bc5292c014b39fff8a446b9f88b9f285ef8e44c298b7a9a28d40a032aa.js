
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(v3);
FuzzerInjectionPoint(3);
v4.sort();
FuzzerInjectionPoint(4);