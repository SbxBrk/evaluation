
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v3 = v2.Intl;
FuzzerInjectionPoint(3);
const v4 = v3.NumberFormat;
FuzzerInjectionPoint(4);
const v5 = v4();
FuzzerInjectionPoint(5);
const v6 = v5.formatRange;
FuzzerInjectionPoint(6);
try { v6(v6, v2, v5, v4, v4); } catch (e) {}
FuzzerInjectionPoint(7);
const t6 = v3.NumberFormat;
FuzzerInjectionPoint(8);
t6(v5, v5).formatRange(4294967296n, 4294967296n);
FuzzerInjectionPoint(9);