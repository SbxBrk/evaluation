
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(6);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(256, { maxByteLength: 3058 });
FuzzerInjectionPoint(3);
const v9 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);