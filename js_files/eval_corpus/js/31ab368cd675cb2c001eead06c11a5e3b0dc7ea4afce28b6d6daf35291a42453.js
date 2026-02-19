
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
v2.getCanonicalLocales();
FuzzerInjectionPoint(3);
const v4 = v2.DisplayNames;
FuzzerInjectionPoint(4);
try { new v4(); } catch (e) {}
FuzzerInjectionPoint(5);