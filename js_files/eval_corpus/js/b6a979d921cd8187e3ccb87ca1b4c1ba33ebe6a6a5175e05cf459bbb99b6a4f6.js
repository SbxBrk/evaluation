
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = constructor().Intl.Locale.prototype.maximize;
FuzzerInjectionPoint(2);
try { v6.apply(-497227373); } catch (e) {}
FuzzerInjectionPoint(3);