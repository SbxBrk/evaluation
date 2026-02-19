
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = 536870888 >> 3;
FuzzerInjectionPoint(2);
const v5 = constructor();
FuzzerInjectionPoint(3);
const v7 = v5.Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
v7(v5, v3, v5, v7, v5).formatRange(7, v3);
FuzzerInjectionPoint(5);