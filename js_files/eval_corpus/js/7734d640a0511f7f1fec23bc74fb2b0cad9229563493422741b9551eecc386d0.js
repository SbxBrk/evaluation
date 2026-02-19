
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(7);
FuzzerInjectionPoint(2);
new BigUint64Array(v2);
FuzzerInjectionPoint(3);
const v8 = constructor().Intl.DisplayNames;
FuzzerInjectionPoint(4);
v8.supportedLocalesOf(v8, v8, v8);
FuzzerInjectionPoint(5);