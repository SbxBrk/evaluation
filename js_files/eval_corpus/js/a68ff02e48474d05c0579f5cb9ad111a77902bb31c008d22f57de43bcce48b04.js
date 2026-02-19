
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(0, { maxByteLength: 0 });
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
Object.values(v5);
FuzzerInjectionPoint(4);