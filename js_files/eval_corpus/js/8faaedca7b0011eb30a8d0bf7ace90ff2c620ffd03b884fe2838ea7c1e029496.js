
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(4);
FuzzerInjectionPoint(2);
v3[31] = 4;
FuzzerInjectionPoint(3);
const v8 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(4);
const v9 = new Float64Array(v8);
FuzzerInjectionPoint(5);
v9.set(v3);
FuzzerInjectionPoint(6);