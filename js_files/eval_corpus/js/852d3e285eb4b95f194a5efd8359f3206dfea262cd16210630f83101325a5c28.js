
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(461, { maxByteLength: 536870887 });
FuzzerInjectionPoint(2);
const v8 = new Float32Array(v5, 4);
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v5);
FuzzerInjectionPoint(4);
v9.set(v8);
FuzzerInjectionPoint(5);