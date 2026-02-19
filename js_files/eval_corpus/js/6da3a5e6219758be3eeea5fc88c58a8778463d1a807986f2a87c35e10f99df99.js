
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(1446, { maxByteLength: 1446 });
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(v3);
FuzzerInjectionPoint(3);
Object.values(v5);
FuzzerInjectionPoint(4);