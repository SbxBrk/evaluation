
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(16, { maxByteLength: 2698552632 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
new Int8Array(v6);
FuzzerInjectionPoint(4);