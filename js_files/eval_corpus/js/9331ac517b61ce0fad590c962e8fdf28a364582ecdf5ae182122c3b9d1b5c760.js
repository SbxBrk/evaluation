
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1073741824 };
FuzzerInjectionPoint(2);
const v5 = new Float64Array(6);
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(491, v2);
FuzzerInjectionPoint(4);
const v9 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(5);
v9.set(v5);
FuzzerInjectionPoint(6);