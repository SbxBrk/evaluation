
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.NumberFormat;
FuzzerInjectionPoint(4);
const t3 = v3(constructor, v2, v1, v3, v1);
FuzzerInjectionPoint(5);
t3.valueOf = BigInt;
FuzzerInjectionPoint(6);