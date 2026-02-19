
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(118, { maxByteLength: 268435456 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v5);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(4);
const v12 = new Float64Array(v11);
FuzzerInjectionPoint(5);
v12.set(v6);
FuzzerInjectionPoint(6);