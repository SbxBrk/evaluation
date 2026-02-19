
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v4 = v2.Intl.Collator;
FuzzerInjectionPoint(3);
const v6 = v4(constructor, 256, v2, constructor, v4).resolvedOptions;
FuzzerInjectionPoint(4);
try { v6.apply(256); } catch (e) {}
FuzzerInjectionPoint(5);