
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4096, { maxByteLength: 4096 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v4);
FuzzerInjectionPoint(3);
const v8 = new Float32Array(v4);
FuzzerInjectionPoint(4);
v8[743] = v8;
FuzzerInjectionPoint(5);
v8.set(v7);
FuzzerInjectionPoint(6);