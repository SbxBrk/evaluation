
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2164);
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
v5.lastIndexOf(9);
FuzzerInjectionPoint(4);