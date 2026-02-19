
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(256, { maxByteLength: 3709 });
FuzzerInjectionPoint(3);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);