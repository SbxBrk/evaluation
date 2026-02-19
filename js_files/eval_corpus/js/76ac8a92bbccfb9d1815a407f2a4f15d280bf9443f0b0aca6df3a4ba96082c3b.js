
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(13);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(256, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);