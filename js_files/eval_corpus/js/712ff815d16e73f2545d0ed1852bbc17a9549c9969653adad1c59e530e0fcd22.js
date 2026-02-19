
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(257);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(491);
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
v7.set(v2);
FuzzerInjectionPoint(5);