
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
v8.set(v7);
FuzzerInjectionPoint(5);