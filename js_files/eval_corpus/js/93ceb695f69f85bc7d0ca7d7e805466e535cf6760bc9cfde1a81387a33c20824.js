
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(10, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
const v8 = new Int16Array(v4);
FuzzerInjectionPoint(4);
v8.set(v6);
FuzzerInjectionPoint(5);