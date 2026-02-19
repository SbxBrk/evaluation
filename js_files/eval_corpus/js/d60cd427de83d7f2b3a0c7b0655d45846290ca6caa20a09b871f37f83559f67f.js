
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(2);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(256);
FuzzerInjectionPoint(3);
new Float32Array(v2);
FuzzerInjectionPoint(4);
new Int16Array(v5);
FuzzerInjectionPoint(5);