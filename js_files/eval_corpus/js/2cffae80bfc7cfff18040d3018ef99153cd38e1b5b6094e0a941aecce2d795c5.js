
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(Float32Array);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(v7);
FuzzerInjectionPoint(4);
v8.set(v2);
FuzzerInjectionPoint(5);