
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(518, { maxByteLength: 518 });
FuzzerInjectionPoint(2);
const v5 = new Float32Array(v4);
FuzzerInjectionPoint(3);
const v7 = new Uint16Array(v4);
FuzzerInjectionPoint(4);
v7.set(v5);
FuzzerInjectionPoint(5);