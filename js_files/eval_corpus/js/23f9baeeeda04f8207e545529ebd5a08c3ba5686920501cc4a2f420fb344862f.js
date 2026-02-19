
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 512 };
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(127, v4);
FuzzerInjectionPoint(3);
const v6 = new Int32Array(v5);
FuzzerInjectionPoint(4);
const v9 = new SharedArrayBuffer(256, v4);
FuzzerInjectionPoint(5);
const v11 = new Float64Array(v9);
FuzzerInjectionPoint(6);
v11.set(v6);
FuzzerInjectionPoint(7);