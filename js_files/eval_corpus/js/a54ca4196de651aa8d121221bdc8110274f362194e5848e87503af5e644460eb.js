
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(3499, { maxByteLength: 3499 });
FuzzerInjectionPoint(2);
const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(3);
const v9 = new Int32Array(5);
FuzzerInjectionPoint(4);
v8.set(v9);
FuzzerInjectionPoint(5);