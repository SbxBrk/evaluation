
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(106, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
const v7 = new BigUint64Array(v5);
FuzzerInjectionPoint(3);
v7.includes(5);
FuzzerInjectionPoint(4);