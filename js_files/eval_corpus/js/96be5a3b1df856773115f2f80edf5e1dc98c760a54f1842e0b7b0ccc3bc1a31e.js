
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(10, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(10, { maxByteLength: 38721.29611928039 });
FuzzerInjectionPoint(4);
const v13 = new Float32Array(v11);
FuzzerInjectionPoint(5);
v6.set(v13);
FuzzerInjectionPoint(6);