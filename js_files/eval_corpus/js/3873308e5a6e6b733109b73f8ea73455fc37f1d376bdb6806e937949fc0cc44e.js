
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;
FuzzerInjectionPoint(2);
const v3 = constructor().Intl;
FuzzerInjectionPoint(3);
const v4 = v3.Locale;
FuzzerInjectionPoint(4);
try { new v4(v0, v3); } catch (e) {}
FuzzerInjectionPoint(5);