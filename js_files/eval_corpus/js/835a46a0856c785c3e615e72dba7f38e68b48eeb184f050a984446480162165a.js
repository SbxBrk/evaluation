
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 1446 };
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(v3, v3);
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array(v4);
FuzzerInjectionPoint(4);
Object.values(v5);
FuzzerInjectionPoint(5);