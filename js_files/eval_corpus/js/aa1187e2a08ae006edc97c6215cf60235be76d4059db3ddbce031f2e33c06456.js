
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(4);
FuzzerInjectionPoint(2);
const v6 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(3);
try { v6.supportedLocalesOf(v2); } catch (e) {}
FuzzerInjectionPoint(4);