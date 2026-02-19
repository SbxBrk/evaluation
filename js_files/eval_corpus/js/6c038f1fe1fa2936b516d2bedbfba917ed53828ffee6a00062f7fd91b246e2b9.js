
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(constructor, constructor, constructor, constructor).Intl.PluralRules;
FuzzerInjectionPoint(2);
const v4 = new t0();
FuzzerInjectionPoint(3);
const v5 = v4.selectRange;
FuzzerInjectionPoint(4);
try { v5(); } catch (e) {}
FuzzerInjectionPoint(5);