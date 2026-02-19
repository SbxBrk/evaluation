
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(3936);
FuzzerInjectionPoint(2);
const v5 = new Int32Array(v3);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);