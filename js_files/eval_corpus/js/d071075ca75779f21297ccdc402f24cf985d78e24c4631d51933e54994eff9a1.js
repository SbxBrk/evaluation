
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v5);
FuzzerInjectionPoint(3);
const t2 = v6.constructor;
FuzzerInjectionPoint(4);
new t2(v6);
FuzzerInjectionPoint(5);