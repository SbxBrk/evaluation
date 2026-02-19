
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(2164);
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(v3);
FuzzerInjectionPoint(3);
new Float64Array(v4);
FuzzerInjectionPoint(4);