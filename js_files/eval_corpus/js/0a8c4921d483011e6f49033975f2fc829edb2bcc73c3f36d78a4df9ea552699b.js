
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(4);
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(212, { maxByteLength: 212 });
FuzzerInjectionPoint(3);
const v9 = new BigUint64Array(v7);
FuzzerInjectionPoint(4);
v9.set(v2);
FuzzerInjectionPoint(5);