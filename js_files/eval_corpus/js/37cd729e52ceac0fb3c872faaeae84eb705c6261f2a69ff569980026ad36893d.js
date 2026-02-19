
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(65537, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(2);
const v7 = new BigInt64Array(v5);
FuzzerInjectionPoint(3);
const v9 = new BigUint64Array(3714);
FuzzerInjectionPoint(4);
v7.set(v9);
FuzzerInjectionPoint(5);