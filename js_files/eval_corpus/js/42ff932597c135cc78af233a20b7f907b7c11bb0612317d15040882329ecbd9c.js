
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v4 = v2.TypeError.prototype;
FuzzerInjectionPoint(3);
const t1 = v2.Intl.NumberFormat;
FuzzerInjectionPoint(4);
const v7 = t1();
FuzzerInjectionPoint(5);
try { v7.formatRangeToParts(v4, -9223372036854775807n); } catch (e) {}
FuzzerInjectionPoint(6);