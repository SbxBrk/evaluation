
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
try { v3.ListFormat(); } catch (e) {}
FuzzerInjectionPoint(3);
const t2 = v3.PluralRules;
FuzzerInjectionPoint(4);
const v6 = new t2();
FuzzerInjectionPoint(5);
v6.select(1000000000000.0);
FuzzerInjectionPoint(6);