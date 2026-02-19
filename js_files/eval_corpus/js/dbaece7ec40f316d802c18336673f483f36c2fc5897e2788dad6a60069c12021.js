
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(2);
FuzzerInjectionPoint(2);
const v4 = new Uint16Array(v3);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(v4);
FuzzerInjectionPoint(4);