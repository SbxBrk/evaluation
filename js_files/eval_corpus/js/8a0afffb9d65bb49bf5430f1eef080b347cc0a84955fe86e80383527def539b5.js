
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(10, v3);
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(4);
const v9 = new ArrayBuffer(129, v3);
FuzzerInjectionPoint(5);
const v10 = new Uint16Array(v9);
FuzzerInjectionPoint(6);
v10.set(v7);
FuzzerInjectionPoint(7);