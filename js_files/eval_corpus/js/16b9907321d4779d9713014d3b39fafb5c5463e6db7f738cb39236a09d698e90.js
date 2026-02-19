
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(135);
FuzzerInjectionPoint(2);
const v5 = constructor(v2, 135, constructor, Uint16Array, v2).Intl;
FuzzerInjectionPoint(3);
const v6 = v5.Collator;
FuzzerInjectionPoint(4);
try { v6.supportedLocalesOf(v2); } catch (e) {}
FuzzerInjectionPoint(5);
const v8 = v5.PluralRules;
FuzzerInjectionPoint(6);
const v9 = new v8(v6, constructor, 135, v8, v5);
FuzzerInjectionPoint(7);
v9.resolvedOptions(constructor, v2, 135, v6, v6);
FuzzerInjectionPoint(8);