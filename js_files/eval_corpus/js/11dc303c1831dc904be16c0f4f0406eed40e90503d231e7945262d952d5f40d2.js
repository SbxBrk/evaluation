
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(11);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(4096, { maxByteLength: 4096 });
FuzzerInjectionPoint(3);
const v9 = new Int8Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);