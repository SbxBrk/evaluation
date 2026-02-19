
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Uint16Array(v5);
FuzzerInjectionPoint(4);
v8.set(v6);
FuzzerInjectionPoint(5);