
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v4 = new Int8Array(3251);
FuzzerInjectionPoint(3);
const v6 = [];
FuzzerInjectionPoint(4);
Reflect.apply(v1.toSorted, v4, v6);
FuzzerInjectionPoint(5);