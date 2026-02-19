
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(841);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);