
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(3379, { maxByteLength: 3379 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
v6.indexOf(3379);
FuzzerInjectionPoint(4);