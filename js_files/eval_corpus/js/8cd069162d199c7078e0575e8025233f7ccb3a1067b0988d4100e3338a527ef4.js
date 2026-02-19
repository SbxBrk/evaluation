
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v3 = Symbol.match;
FuzzerInjectionPoint(3);
const v4 = v1.Intl;
FuzzerInjectionPoint(4);
try { v4.supportedValuesOf(v3); } catch (e) {}
FuzzerInjectionPoint(5);
const t4 = v4.PluralRules;
FuzzerInjectionPoint(6);
const v7 = new t4();
FuzzerInjectionPoint(7);
v7.resolvedOptions();
FuzzerInjectionPoint(8);