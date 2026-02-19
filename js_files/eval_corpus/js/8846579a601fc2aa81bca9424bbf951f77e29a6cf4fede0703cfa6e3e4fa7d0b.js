
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(2);
const v8 = new Uint8Array(v6, undefined, Array);
FuzzerInjectionPoint(3);
const v9 = { ...v8 };
FuzzerInjectionPoint(4);