
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2, { maxByteLength: 10 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Int16Array(v5);
FuzzerInjectionPoint(4);
v7.set(v8);
FuzzerInjectionPoint(5);