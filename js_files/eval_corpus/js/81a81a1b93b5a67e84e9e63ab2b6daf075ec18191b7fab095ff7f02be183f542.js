
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(408, { maxByteLength: 2671087546 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(3);
new Float64Array(v7);
FuzzerInjectionPoint(4);