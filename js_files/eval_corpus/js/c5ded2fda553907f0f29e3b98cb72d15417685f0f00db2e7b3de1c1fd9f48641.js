
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 65536 };
FuzzerInjectionPoint(2);
const v4 = new Int32Array(27);
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(1024, v2);
FuzzerInjectionPoint(4);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(5);
v9.set(v4);
FuzzerInjectionPoint(6);