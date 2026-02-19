
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[1] = 127;
FuzzerInjectionPoint(2);
const v3 = new Float32Array(Float32Array);
FuzzerInjectionPoint(3);
const v8 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(4);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(5);
v9.set(v3);
FuzzerInjectionPoint(6);