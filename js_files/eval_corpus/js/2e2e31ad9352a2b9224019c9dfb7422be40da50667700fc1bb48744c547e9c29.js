
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(11);
FuzzerInjectionPoint(2);
v3.constructor = BigUint64Array;
FuzzerInjectionPoint(3);
v3.slice();
FuzzerInjectionPoint(4);