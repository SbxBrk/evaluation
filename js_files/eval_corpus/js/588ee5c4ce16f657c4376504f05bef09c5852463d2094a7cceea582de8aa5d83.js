
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(8);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v8);
FuzzerInjectionPoint(4);
v9.set(v3);
FuzzerInjectionPoint(5);