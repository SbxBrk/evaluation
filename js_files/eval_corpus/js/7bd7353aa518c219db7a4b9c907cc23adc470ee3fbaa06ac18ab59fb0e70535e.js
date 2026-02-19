
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v8 = new Float32Array(v7);
FuzzerInjectionPoint(3);
v8.set("-6250");
FuzzerInjectionPoint(4);
const v10 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(5);
v10.set(v8);
FuzzerInjectionPoint(6);