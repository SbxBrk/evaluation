
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65536];
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(3);
const v6 = t0().resolvedOptions;
FuzzerInjectionPoint(4);
try { v6.call(v0); } catch (e) {}
FuzzerInjectionPoint(5);