
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(2);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
new Float32Array(v7);
FuzzerInjectionPoint(4);