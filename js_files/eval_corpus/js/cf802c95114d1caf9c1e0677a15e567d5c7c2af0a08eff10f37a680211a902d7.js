
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(constructor).Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v4 = t0();
FuzzerInjectionPoint(3);
try { v4.formatRangeToParts(); } catch (e) {}
FuzzerInjectionPoint(4);