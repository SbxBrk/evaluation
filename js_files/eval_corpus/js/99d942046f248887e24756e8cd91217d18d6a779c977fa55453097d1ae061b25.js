
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65331];
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(3);
const v6 = new t0();
FuzzerInjectionPoint(4);
try { v6.selectRange(v0, Int32Array); } catch (e) {}
FuzzerInjectionPoint(5);