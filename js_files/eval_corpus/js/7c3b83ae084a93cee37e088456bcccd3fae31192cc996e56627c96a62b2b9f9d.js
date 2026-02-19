
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2341, { maxByteLength: 2341 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(4);
const v12 = new Uint8ClampedArray(v11);
FuzzerInjectionPoint(5);
v12.set(v6);
FuzzerInjectionPoint(6);