
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v3.NumberFormat;
FuzzerInjectionPoint(3);
const v5 = t1(v3, 2266);
FuzzerInjectionPoint(4);
try { v5.formatRange(2266); } catch (e) {}
FuzzerInjectionPoint(5);