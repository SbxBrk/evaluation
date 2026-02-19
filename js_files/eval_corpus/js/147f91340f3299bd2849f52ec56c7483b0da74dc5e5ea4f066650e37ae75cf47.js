
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -Infinity;
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(2391, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(v6);
FuzzerInjectionPoint(4);
v7.indexOf(v1);
FuzzerInjectionPoint(5);