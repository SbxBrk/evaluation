
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.Collator(v1, v1, this);
FuzzerInjectionPoint(3);
const v3 = v2.resolvedOptions(v2, v2);
FuzzerInjectionPoint(4);
const v5 = this.Intl;
FuzzerInjectionPoint(5);
const t4 = v5.Collator;
FuzzerInjectionPoint(6);
t4(v5, v3);
FuzzerInjectionPoint(7);