
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
new Int32Array(v6);
FuzzerInjectionPoint(4);