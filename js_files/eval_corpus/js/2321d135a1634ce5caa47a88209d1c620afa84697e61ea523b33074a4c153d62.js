
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 536870888 >> 536870888;
FuzzerInjectionPoint(2);
const v3 = 536870888 != 536870888;
FuzzerInjectionPoint(3);
const v6 = constructor().Intl;
FuzzerInjectionPoint(4);
const t3 = v6.NumberFormat;
FuzzerInjectionPoint(5);
t3().formatRangeToParts(v3, v3);
FuzzerInjectionPoint(6);
const t4 = v6.DateTimeFormat;
FuzzerInjectionPoint(7);
t4(v3, v6).formatRange(7, v2);
FuzzerInjectionPoint(8);