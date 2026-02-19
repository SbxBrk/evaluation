
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(128);
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
v5.constructor = BigUint64Array;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);