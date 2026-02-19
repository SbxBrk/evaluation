
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 65537 };
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(5);
FuzzerInjectionPoint(3);
const v7 = new ArrayBuffer(3499, v4);
FuzzerInjectionPoint(4);
const v9 = new Float64Array(v7);
FuzzerInjectionPoint(5);
v9.set(v5);
FuzzerInjectionPoint(6);