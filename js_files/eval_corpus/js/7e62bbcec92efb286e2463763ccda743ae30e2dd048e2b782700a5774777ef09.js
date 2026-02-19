
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, constructor, -5.892561542046475e+307);
FuzzerInjectionPoint(2);
const v5 = v3.Intl.NumberFormat;
FuzzerInjectionPoint(3);
const v7 = v5(-1000000000.0, v3, v3, v5).formatRangeToParts(-1000000000.0, -5.892561542046475e+307);
FuzzerInjectionPoint(4);
const v8 = { 128: v7 };
FuzzerInjectionPoint(5);
const t4 = d8.serializer.serialize;
FuzzerInjectionPoint(6);
t4(v8);
FuzzerInjectionPoint(7);