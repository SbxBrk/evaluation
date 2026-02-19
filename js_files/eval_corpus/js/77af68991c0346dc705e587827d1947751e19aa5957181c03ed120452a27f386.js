
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v4 = v3.prototype;
FuzzerInjectionPoint(3);
try { v4.formatToParts(v4, v3); } catch (e) {}
FuzzerInjectionPoint(4);