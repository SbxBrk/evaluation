
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Int8Array(v5);
FuzzerInjectionPoint(4);
v8.set(v7);
FuzzerInjectionPoint(5);