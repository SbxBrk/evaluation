
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1000, { maxByteLength: 3062 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
new Uint32Array(v7);
FuzzerInjectionPoint(4);