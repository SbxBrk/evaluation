
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(4, { maxByteLength: 4294967295 });
FuzzerInjectionPoint(3);
const v9 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(4);
const v11 = new ArrayBuffer(129, v3);
FuzzerInjectionPoint(5);
const v12 = new Uint32Array(v11);
FuzzerInjectionPoint(6);
v12.set(v9);
FuzzerInjectionPoint(7);