
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(1073741824);
FuzzerInjectionPoint(2);
WeakMap.constructor;
FuzzerInjectionPoint(3);