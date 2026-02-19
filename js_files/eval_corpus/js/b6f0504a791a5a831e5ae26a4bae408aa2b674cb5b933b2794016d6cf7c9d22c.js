
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = constructor().Intl.NumberFormat.prototype.formatToParts;
FuzzerInjectionPoint(2);
try { v6.apply(128); } catch (e) {}
FuzzerInjectionPoint(3);