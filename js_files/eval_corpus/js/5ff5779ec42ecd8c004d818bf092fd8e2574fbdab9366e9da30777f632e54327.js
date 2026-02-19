
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(-1178270398).Intl;
FuzzerInjectionPoint(2);
v4.DisplayNames.supportedLocalesOf(constructor);
FuzzerInjectionPoint(3);
const v7 = v4.DateTimeFormat;
FuzzerInjectionPoint(4);
const v8 = v7(v7);
FuzzerInjectionPoint(5);
try { v8.formatRangeToParts(-1178270398, NaN); } catch (e) {}
FuzzerInjectionPoint(6);