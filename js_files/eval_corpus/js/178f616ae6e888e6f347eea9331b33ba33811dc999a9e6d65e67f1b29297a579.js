
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(2);
const v9 = new SharedArrayBuffer(4, { maxByteLength: 4294967295 });
FuzzerInjectionPoint(3);
const v10 = new Uint16Array(v9);
FuzzerInjectionPoint(4);
const v12 = new ArrayBuffer(129, v4);
FuzzerInjectionPoint(5);
const v13 = new Uint32Array(v12);
FuzzerInjectionPoint(6);
v13.set(v10);
FuzzerInjectionPoint(7);