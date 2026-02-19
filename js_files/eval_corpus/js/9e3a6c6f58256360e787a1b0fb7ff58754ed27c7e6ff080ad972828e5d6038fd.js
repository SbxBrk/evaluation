
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const v3 = v2.DateTimeFormat;
FuzzerInjectionPoint(3);
const v4 = v3();
FuzzerInjectionPoint(4);
try { v4.formatRangeToParts(v2, v3); } catch (e) {}
FuzzerInjectionPoint(5);