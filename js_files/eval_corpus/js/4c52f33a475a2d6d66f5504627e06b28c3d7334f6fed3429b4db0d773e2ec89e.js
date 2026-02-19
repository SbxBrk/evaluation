
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(64);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(127, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(3);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);