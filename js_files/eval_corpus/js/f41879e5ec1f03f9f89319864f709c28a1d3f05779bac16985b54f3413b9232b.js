
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(3721665499, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(2);
new Uint8ClampedArray(v3);
FuzzerInjectionPoint(3);