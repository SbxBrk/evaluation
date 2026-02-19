
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.905646570698899e+307];
FuzzerInjectionPoint(2);
const v2 = constructor(constructor, v0, v0, constructor, v0);
FuzzerInjectionPoint(3);
v2.constructor = v0;
FuzzerInjectionPoint(4);
const v4 = v2.Intl.NumberFormat;
FuzzerInjectionPoint(5);
v4(v4).formatToParts(constructor);
FuzzerInjectionPoint(6);