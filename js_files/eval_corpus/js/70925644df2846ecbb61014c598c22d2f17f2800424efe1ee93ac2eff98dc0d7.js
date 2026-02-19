
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v4);
FuzzerInjectionPoint(3);
const v8 = new Uint32Array(v4);
FuzzerInjectionPoint(4);
v8.set(v7);
FuzzerInjectionPoint(5);