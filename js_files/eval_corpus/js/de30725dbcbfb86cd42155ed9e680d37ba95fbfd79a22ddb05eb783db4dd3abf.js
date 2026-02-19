
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(3);
const v8 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(4);
v8.set(v7);
FuzzerInjectionPoint(5);