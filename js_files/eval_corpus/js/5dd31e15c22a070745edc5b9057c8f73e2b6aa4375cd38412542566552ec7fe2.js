
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 65537 };
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(5);
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(3499, v4);
FuzzerInjectionPoint(4);
const v9 = new Float32Array(v8);
FuzzerInjectionPoint(5);
v9.set(v6);
FuzzerInjectionPoint(6);