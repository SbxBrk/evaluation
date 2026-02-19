
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v4 = t0();
FuzzerInjectionPoint(3);
v4.resolvedOptions(constructor);
FuzzerInjectionPoint(4);
const v6 = v4.resolvedOptions;
FuzzerInjectionPoint(5);
try { v6(); } catch (e) {}
FuzzerInjectionPoint(6);