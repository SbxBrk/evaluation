
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(8, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
v6[1] = v6;
FuzzerInjectionPoint(4);
const v11 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(5);
const v13 = new Uint8Array(v11);
FuzzerInjectionPoint(6);
v13.set(v6);
FuzzerInjectionPoint(7);