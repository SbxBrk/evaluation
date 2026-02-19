
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(256, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
v7.lastIndexOf(11);
FuzzerInjectionPoint(4);