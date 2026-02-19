
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(Uint8Array);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(129, { maxByteLength: 256 });
FuzzerInjectionPoint(3);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);