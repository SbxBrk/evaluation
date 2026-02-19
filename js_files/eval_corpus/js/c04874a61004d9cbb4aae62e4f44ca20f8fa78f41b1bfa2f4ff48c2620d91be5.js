
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(4096, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v8 = new BigUint64Array(v6);
FuzzerInjectionPoint(3);
v8.toString();
FuzzerInjectionPoint(4);
const v10 = new Uint32Array(877);
FuzzerInjectionPoint(5);
v10.fill();
FuzzerInjectionPoint(6);