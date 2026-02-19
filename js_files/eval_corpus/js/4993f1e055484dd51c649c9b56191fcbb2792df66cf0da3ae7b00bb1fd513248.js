
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(2);
const v7 = new Int32Array(v4);
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(v4);
FuzzerInjectionPoint(4);
v8.set(v7);
FuzzerInjectionPoint(5);