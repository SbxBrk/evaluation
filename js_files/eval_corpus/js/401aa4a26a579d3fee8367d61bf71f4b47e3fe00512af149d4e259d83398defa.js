
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(65537, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
const v9 = new BigUint64Array(1);
FuzzerInjectionPoint(4);
v6.set(v9);
FuzzerInjectionPoint(5);