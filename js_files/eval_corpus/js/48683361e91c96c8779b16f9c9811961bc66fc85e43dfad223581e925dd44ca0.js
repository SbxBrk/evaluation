
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(10, { maxByteLength: 38721.29611928039 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Uint32Array(v5);
FuzzerInjectionPoint(4);
v8.set(v7);
FuzzerInjectionPoint(5);