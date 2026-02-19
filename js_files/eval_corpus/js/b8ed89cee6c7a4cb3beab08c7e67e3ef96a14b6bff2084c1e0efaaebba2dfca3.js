
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 65537 };
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(41);
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v7, Int16Array, 2);
FuzzerInjectionPoint(4);
const v11 = new ArrayBuffer(3499, v2);
FuzzerInjectionPoint(5);
const v13 = new Float64Array(v11);
FuzzerInjectionPoint(6);
v13.set(v9);
FuzzerInjectionPoint(7);