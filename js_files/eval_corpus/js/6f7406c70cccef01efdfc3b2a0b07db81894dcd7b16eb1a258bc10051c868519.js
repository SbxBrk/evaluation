
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v8 = new Uint32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v1);
FuzzerInjectionPoint(5);