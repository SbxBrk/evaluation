
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Uint32Array];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(3);
const v8 = new Int32Array(v6);
FuzzerInjectionPoint(4);
v8.set(v1);
FuzzerInjectionPoint(5);