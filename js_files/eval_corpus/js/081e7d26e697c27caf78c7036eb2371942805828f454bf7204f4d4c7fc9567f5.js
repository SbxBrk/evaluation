
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
try { v2.DurationFormat(v2, v2, constructor, v2, constructor); } catch (e) {}
FuzzerInjectionPoint(3);