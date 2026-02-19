
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 21 };
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(21, v2);
FuzzerInjectionPoint(3);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(4);
v6[-2] = v2;
FuzzerInjectionPoint(5);