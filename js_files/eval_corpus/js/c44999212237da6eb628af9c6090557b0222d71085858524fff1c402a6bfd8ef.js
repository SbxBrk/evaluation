
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(11, { maxByteLength: 21 });
FuzzerInjectionPoint(2);
const v8 = new Float32Array(v6, 4.0);
FuzzerInjectionPoint(3);
const v9 = new Int32Array(v6);
FuzzerInjectionPoint(4);
v9.set(v8);
FuzzerInjectionPoint(5);