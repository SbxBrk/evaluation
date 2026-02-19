
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(5);
FuzzerInjectionPoint(2);
const v4 = new BigInt64Array(5, 5, 5);
FuzzerInjectionPoint(3);
const v6 = [];
FuzzerInjectionPoint(4);
Reflect.apply(v4.toSorted, v2, v6);
FuzzerInjectionPoint(5);