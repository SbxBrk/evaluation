
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(Int16Array);
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(129, v5);
FuzzerInjectionPoint(4);
const v9 = new Uint32Array(v8);
FuzzerInjectionPoint(5);
v9.set(v6);
FuzzerInjectionPoint(6);