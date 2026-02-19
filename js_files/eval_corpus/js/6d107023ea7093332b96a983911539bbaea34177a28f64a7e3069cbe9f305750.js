
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(243);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(3379, { maxByteLength: 3379 });
FuzzerInjectionPoint(3);
const v9 = new Float32Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);