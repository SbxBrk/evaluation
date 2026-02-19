
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = BigInt64Array | Int32Array;
FuzzerInjectionPoint(2);
const v6 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(3);
const v7 = new v6(v6, constructor);
FuzzerInjectionPoint(4);
v7.select(v2);
FuzzerInjectionPoint(5);