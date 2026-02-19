
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(9);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(3);
const v9 = new Int32Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);