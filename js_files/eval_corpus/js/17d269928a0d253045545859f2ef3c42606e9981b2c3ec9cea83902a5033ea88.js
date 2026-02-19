
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(536870889);
FuzzerInjectionPoint(2);
const v7 = constructor().Intl.DurationFormat.constructor;
FuzzerInjectionPoint(3);
try { v7(v2); } catch (e) {}
FuzzerInjectionPoint(4);