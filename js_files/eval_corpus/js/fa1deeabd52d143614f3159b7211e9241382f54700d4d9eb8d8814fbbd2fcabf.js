
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 65536 };
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(106, v2);
FuzzerInjectionPoint(3);
const v6 = new BigUint64Array(v4);
FuzzerInjectionPoint(4);
v6.includes(v2);
FuzzerInjectionPoint(5);