
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.DateTimeFormat.prototype;
FuzzerInjectionPoint(2);
try { v4.formatRangeToParts(); } catch (e) {}
FuzzerInjectionPoint(3);