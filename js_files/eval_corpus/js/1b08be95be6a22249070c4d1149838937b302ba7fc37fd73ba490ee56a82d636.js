
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(16, { maxByteLength: 10000 });
FuzzerInjectionPoint(2);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(3);
v8.indexOf(3, 10);
FuzzerInjectionPoint(4);