
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(3);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(3);
const v8 = new Int8Array(v7, 3);
FuzzerInjectionPoint(4);
v8.set(v2);
FuzzerInjectionPoint(5);