
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor("a").Intl.Locale;
FuzzerInjectionPoint(2);
try { new v4("a"); } catch (e) {}
FuzzerInjectionPoint(3);