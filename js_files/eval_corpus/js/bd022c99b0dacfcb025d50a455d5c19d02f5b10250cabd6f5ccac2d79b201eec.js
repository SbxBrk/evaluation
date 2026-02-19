
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(3499, { maxByteLength: 3499 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v8);
FuzzerInjectionPoint(5);