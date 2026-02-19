
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor("bigint", constructor, "bigint", constructor).Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v5 = t0();
FuzzerInjectionPoint(3);
try { v5.formatRangeToParts(constructor, "bigint"); } catch (e) {}
FuzzerInjectionPoint(4);