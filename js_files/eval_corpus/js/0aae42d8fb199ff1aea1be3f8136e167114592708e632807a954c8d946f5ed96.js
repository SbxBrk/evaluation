
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor, constructor, constructor, constructor).Intl;
FuzzerInjectionPoint(2);
const t1 = v2.DateTimeFormat;
FuzzerInjectionPoint(3);
const v4 = t1();
FuzzerInjectionPoint(4);
try { v4.formatRangeToParts(v2); } catch (e) {}
FuzzerInjectionPoint(5);