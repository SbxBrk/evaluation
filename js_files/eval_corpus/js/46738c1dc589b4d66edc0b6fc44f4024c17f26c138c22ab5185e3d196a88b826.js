
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(2);
const v5 = new t0();
FuzzerInjectionPoint(3);
try { v5.formatToParts(-2120266111n); } catch (e) {}
FuzzerInjectionPoint(4);