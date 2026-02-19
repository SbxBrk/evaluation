
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(13, { maxByteLength: 13 });
FuzzerInjectionPoint(2);
const v7 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
v7.constructor = Uint32Array;
FuzzerInjectionPoint(4);
v7.slice();
FuzzerInjectionPoint(5);