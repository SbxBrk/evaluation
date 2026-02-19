
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
v7.lastIndexOf(4294967296);
FuzzerInjectionPoint(4);