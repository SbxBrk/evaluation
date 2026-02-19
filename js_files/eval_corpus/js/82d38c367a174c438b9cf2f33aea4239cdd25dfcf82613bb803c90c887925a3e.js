
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /tR/uy;
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(3);
const v8 = new Uint8ClampedArray(v7, v0, 1);
FuzzerInjectionPoint(4);
v8.lastIndexOf(v8);
FuzzerInjectionPoint(5);