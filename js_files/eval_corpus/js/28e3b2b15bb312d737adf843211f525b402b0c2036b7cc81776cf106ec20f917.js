
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl.Collator;
FuzzerInjectionPoint(2);
v5(v5, v5).compare(-1000000000000.0, "Yl");
FuzzerInjectionPoint(3);