
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(-88088069).Intl.PluralRules;
FuzzerInjectionPoint(2);
v4.localeMatcher = v4;
FuzzerInjectionPoint(3);
try { new v4(-88088069, v4); } catch (e) {}
FuzzerInjectionPoint(4);