
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = constructor().Intl.Locale.prototype.toString;
FuzzerInjectionPoint(2);
try { v6.call(-39654); } catch (e) {}
FuzzerInjectionPoint(3);