
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(Uint8Array);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(14, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v8 = new Float32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v3);
FuzzerInjectionPoint(5);