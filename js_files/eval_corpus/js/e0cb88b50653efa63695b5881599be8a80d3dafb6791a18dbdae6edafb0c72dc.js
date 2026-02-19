
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v4 = v2.Intl.PluralRules;
FuzzerInjectionPoint(3);
const v5 = new v4(constructor, v2, -1073741824, v4);
FuzzerInjectionPoint(4);
const v6 = v5.selectRange;
FuzzerInjectionPoint(5);
try { v6.call(-1073741824); } catch (e) {}
FuzzerInjectionPoint(6);