
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(461, { maxByteLength: 2487047277 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v4, 4);
FuzzerInjectionPoint(3);
const v9 = new Int16Array(v4);
FuzzerInjectionPoint(4);
v9.set(v7);
FuzzerInjectionPoint(5);