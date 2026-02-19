
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
const v11 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(4);
const v13 = new Uint16Array(v11);
FuzzerInjectionPoint(5);
v13.set(v6);
FuzzerInjectionPoint(6);