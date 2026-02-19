
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const t1 = v1.PluralRules;
FuzzerInjectionPoint(3);
const v3 = new t1(this);
FuzzerInjectionPoint(4);
v3.resolvedOptions(this, v1);
FuzzerInjectionPoint(5);