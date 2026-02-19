
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl.Locale.prototype.minimize;
FuzzerInjectionPoint(2);
try { v5(); } catch (e) {}
FuzzerInjectionPoint(3);