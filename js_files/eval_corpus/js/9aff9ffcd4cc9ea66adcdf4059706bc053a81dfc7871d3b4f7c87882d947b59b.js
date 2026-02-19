
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 16 };
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(7, v2);
FuzzerInjectionPoint(3);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(4);
v6.indexOf(v2, 7);
FuzzerInjectionPoint(5);