
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(16, { maxByteLength: 16 });
FuzzerInjectionPoint(2);
const v7 = new Int32Array(v6);
FuzzerInjectionPoint(3);
new Float64Array(v7);
FuzzerInjectionPoint(4);