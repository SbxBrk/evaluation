
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(10, { maxByteLength: 64 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
v6[1] = v6;
FuzzerInjectionPoint(4);
Reflect.construct(Uint8Array, [v6]);
FuzzerInjectionPoint(5);