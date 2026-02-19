
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(3);
Int32Array.from(v7);
FuzzerInjectionPoint(4);