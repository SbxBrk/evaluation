
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(8, { maxByteLength: 1621 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v6);
FuzzerInjectionPoint(3);
const v12 = new ArrayBuffer(129, { maxByteLength: 129 });
FuzzerInjectionPoint(4);
const v13 = new Int32Array(v12);
FuzzerInjectionPoint(5);
v13.set(v7);
FuzzerInjectionPoint(6);