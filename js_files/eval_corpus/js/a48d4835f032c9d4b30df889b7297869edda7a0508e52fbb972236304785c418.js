
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(153, { maxByteLength: 153 });
FuzzerInjectionPoint(3);
const v8 = new Float32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v2);
FuzzerInjectionPoint(5);