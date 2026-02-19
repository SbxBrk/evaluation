
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
v1.getCanonicalLocales(v1);
FuzzerInjectionPoint(3);
v1.v8BreakIterator().resolvedOptions();
FuzzerInjectionPoint(4);
v1.Collator().compare();
FuzzerInjectionPoint(5);