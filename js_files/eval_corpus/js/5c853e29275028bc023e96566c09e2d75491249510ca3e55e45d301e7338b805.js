
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1446 };
FuzzerInjectionPoint(2);
const v3 = new SharedArrayBuffer(v2, v2);
FuzzerInjectionPoint(3);
const v5 = new BigUint64Array(v3);
FuzzerInjectionPoint(4);
Object.values(v5);
FuzzerInjectionPoint(5);