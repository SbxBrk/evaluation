
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
new Float32Array(v6);
FuzzerInjectionPoint(4);