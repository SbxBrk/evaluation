
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(10, v4);
FuzzerInjectionPoint(3);
const v7 = new Int16Array(v6);
FuzzerInjectionPoint(4);
const v9 = new ArrayBuffer(129, v4);
FuzzerInjectionPoint(5);
const v10 = new Uint32Array(v9);
FuzzerInjectionPoint(6);
v10.set(v7);
FuzzerInjectionPoint(7);