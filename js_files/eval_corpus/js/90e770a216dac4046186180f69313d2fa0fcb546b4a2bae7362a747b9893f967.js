
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(204);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v9 = new Uint8Array(v8);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);