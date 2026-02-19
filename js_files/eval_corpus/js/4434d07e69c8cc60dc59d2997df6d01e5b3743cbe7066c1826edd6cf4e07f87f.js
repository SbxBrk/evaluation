
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.Locale;
FuzzerInjectionPoint(4);
const v4 = v3.__proto__(constructor, v3, v1);
FuzzerInjectionPoint(5);
const v5 = v2.NumberFormat;
FuzzerInjectionPoint(6);
const v6 = v5();
FuzzerInjectionPoint(7);
v6.constructor(constructor, v2, v1, v5, v4);
FuzzerInjectionPoint(8);
const t6 = v6.constructor;
FuzzerInjectionPoint(9);
const v9 = t6(v2);
FuzzerInjectionPoint(10);
try { v9.formatRange(v9, v4); } catch (e) {}
FuzzerInjectionPoint(11);