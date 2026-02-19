
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(2);
const v4 = new v3(v3);
FuzzerInjectionPoint(3);
const v5 = v4.resolvedOptions;
FuzzerInjectionPoint(4);
try { v5(); } catch (e) {}
FuzzerInjectionPoint(5);