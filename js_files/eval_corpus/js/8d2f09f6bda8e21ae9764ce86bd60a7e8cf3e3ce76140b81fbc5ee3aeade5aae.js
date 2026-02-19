
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 257 };
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(v3, v3);
FuzzerInjectionPoint(3);
v4.resize(209);
FuzzerInjectionPoint(4);
const v8 = new Int8Array(v4);
FuzzerInjectionPoint(5);
v8.lastIndexOf(8);
FuzzerInjectionPoint(6);