
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(42);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(129, { maxByteLength: 155 });
FuzzerInjectionPoint(3);
const v9 = new Uint16Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);