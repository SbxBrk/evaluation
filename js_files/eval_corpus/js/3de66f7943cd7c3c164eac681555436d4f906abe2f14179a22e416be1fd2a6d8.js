
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 65536 };
FuzzerInjectionPoint(2);
const v5 = new Int32Array(27);
FuzzerInjectionPoint(3);
const v8 = new SharedArrayBuffer(1024, v3);
FuzzerInjectionPoint(4);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(5);
v9.set(v5);
FuzzerInjectionPoint(6);