
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(5, { maxByteLength: 5 });
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(v3);
FuzzerInjectionPoint(3);
new Uint32Array(v5);
FuzzerInjectionPoint(4);