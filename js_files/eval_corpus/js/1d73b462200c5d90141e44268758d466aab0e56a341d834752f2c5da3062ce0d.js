
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 2459 };
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(2459, v2);
FuzzerInjectionPoint(3);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(4);
v6.lastIndexOf(v2);
FuzzerInjectionPoint(5);