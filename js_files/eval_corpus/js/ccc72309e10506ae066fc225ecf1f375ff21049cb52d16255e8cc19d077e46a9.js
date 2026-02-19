
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(16, { maxByteLength: 16 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(3);
new Float32Array(v6);
FuzzerInjectionPoint(4);