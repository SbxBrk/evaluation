
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(256, { maxByteLength: 536870887 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4, 256);
FuzzerInjectionPoint(3);
const v7 = { ...v6 };
FuzzerInjectionPoint(4);