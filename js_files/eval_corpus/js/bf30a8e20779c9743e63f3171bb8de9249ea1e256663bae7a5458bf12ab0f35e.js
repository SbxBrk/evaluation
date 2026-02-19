
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(3);
const v12 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(4);
const v13 = new Float32Array(v12);
FuzzerInjectionPoint(5);
v13.set(v7);
FuzzerInjectionPoint(6);