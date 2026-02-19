
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(10, { maxByteLength: 38721.29611928039 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(3);
const v9 = new ArrayBuffer(129, v6);
FuzzerInjectionPoint(4);
const v10 = new Uint32Array(v9);
FuzzerInjectionPoint(5);
v10.set(v7);
FuzzerInjectionPoint(6);