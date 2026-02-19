
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const t1 = v2.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(3);
const v5 = new t1();
FuzzerInjectionPoint(4);
try { v5.formatToParts(v2, "log10"); } catch (e) {}
FuzzerInjectionPoint(5);