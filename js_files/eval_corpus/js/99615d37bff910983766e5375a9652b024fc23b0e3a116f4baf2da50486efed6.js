
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(73);
FuzzerInjectionPoint(2);
const v8 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(3);
const v9 = new Int16Array(v8);
FuzzerInjectionPoint(4);
v9.set(v3);
FuzzerInjectionPoint(5);