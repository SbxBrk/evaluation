
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(3058, { maxByteLength: 3058 });
FuzzerInjectionPoint(2);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
new Uint8Array(v7);
FuzzerInjectionPoint(4);