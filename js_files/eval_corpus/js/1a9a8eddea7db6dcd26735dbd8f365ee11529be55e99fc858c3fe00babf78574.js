
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(3);
const v12 = new ArrayBuffer(6, { maxByteLength: 512 });
FuzzerInjectionPoint(4);
const v13 = new Int16Array(v12);
FuzzerInjectionPoint(5);
v7.set(v13);
FuzzerInjectionPoint(6);