
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(5);
FuzzerInjectionPoint(2);
v3.constructor = BigInt64Array;
FuzzerInjectionPoint(3);
v3.slice();
FuzzerInjectionPoint(4);