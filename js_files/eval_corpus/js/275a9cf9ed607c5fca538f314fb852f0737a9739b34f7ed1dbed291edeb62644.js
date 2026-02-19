
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0];
FuzzerInjectionPoint(2);
const v4 = constructor().Intl.Collator;
FuzzerInjectionPoint(3);
v4.ignorePunctuation = v0;
FuzzerInjectionPoint(4);
const v5 = v4(v4, v4);
FuzzerInjectionPoint(5);
v5.resolvedOptions(v5);
FuzzerInjectionPoint(6);