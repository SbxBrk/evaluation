
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1024, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
new Int32Array(v6);
FuzzerInjectionPoint(4);