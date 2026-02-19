
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v7 = new Int32Array(v5);
FuzzerInjectionPoint(3);
new Float32Array(v7);
FuzzerInjectionPoint(4);