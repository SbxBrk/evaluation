
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(2);
const v5 = new v4(v4);
FuzzerInjectionPoint(3);
try { v5.select(1087926451n); } catch (e) {}
FuzzerInjectionPoint(4);