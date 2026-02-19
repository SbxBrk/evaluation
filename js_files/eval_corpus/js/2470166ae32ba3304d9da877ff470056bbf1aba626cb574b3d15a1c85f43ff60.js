
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1, { maxByteLength: 207 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(4);
const v13 = new Int16Array(v11);
FuzzerInjectionPoint(5);
v13.set(v6);
FuzzerInjectionPoint(6);