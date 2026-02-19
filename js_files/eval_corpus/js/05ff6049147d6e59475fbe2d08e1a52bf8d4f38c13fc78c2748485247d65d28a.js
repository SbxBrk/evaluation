
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Int16Array(v5);
FuzzerInjectionPoint(4);
v8.set(v6);
FuzzerInjectionPoint(5);