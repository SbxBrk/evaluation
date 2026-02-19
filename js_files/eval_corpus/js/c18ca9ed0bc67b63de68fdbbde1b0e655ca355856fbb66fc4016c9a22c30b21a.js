
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
const v5 = constructor().Intl.Locale;
FuzzerInjectionPoint(3);
try { new v5(v1, null); } catch (e) {}
FuzzerInjectionPoint(4);