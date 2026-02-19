
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(10, { maxByteLength: 779 });
FuzzerInjectionPoint(2);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(128, { maxByteLength: 129 });
FuzzerInjectionPoint(4);
const v12 = new Uint8Array(v11);
FuzzerInjectionPoint(5);
v12.set(v8);
FuzzerInjectionPoint(6);