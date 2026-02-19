
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, constructor, 9223372036854775807n, constructor, constructor).Intl;
FuzzerInjectionPoint(2);
const v4 = v3.DateTimeFormat;
FuzzerInjectionPoint(3);
const v5 = v4(v3, v4);
FuzzerInjectionPoint(4);
try { v5.formatToParts(9223372036854775807n); } catch (e) {}
FuzzerInjectionPoint(5);