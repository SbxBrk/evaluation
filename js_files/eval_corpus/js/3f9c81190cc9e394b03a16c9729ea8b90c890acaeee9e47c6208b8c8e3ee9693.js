
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1446, { maxByteLength: 1446 });
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
Object.entries(v5);
FuzzerInjectionPoint(4);