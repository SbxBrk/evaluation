
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(10);
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(2164, { maxByteLength: 2164 });
FuzzerInjectionPoint(3);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);