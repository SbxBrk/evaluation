
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v4);
FuzzerInjectionPoint(3);
v7[1] = undefined;
FuzzerInjectionPoint(4);
Uint32Array.from(v7);
FuzzerInjectionPoint(5);