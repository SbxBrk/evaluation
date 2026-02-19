
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(127, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
const v12 = new SharedArrayBuffer(3936, { maxByteLength: 1064247757 });
FuzzerInjectionPoint(4);
const v13 = new Float32Array(v12);
FuzzerInjectionPoint(5);
v13.set(v6);
FuzzerInjectionPoint(6);