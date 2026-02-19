
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array);
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(4);
v7.set(v1);
FuzzerInjectionPoint(5);