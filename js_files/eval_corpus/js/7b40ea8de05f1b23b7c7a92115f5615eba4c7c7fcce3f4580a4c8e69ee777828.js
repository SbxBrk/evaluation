
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(1174);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);