
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor(constructor, constructor, constructor).Intl.PluralRules;
FuzzerInjectionPoint(2);
v5.roundingMode = "5As8";
FuzzerInjectionPoint(3);
try { new v5(-88088069, v5); } catch (e) {}
FuzzerInjectionPoint(4);