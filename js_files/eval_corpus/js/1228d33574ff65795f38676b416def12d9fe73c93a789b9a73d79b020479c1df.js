
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
const v6 = t0().formatRange;
FuzzerInjectionPoint(3);
try { v6.call(-1000000.0); } catch (e) {}
FuzzerInjectionPoint(4);