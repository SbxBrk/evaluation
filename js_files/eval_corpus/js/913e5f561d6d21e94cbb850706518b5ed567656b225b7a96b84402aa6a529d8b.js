
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(862, { maxByteLength: 862 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v5);
FuzzerInjectionPoint(3);
Object.entries(v6);
FuzzerInjectionPoint(4);