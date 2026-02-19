
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(256);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(3);
const v8 = new Float64Array(v7);
FuzzerInjectionPoint(4);
v8.set(v2);
FuzzerInjectionPoint(5);