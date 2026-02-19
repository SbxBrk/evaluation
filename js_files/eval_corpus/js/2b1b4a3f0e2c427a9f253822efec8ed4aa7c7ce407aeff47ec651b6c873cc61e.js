
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Float64Array(5);
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(125, { maxByteLength: 65535 });
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v8);
FuzzerInjectionPoint(4);
v9.set(v4);
FuzzerInjectionPoint(5);