
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-14724,7,6,6,6,-6,-10];
FuzzerInjectionPoint(2);
const v4 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(3);
try { v4.supportedLocalesOf(v0); } catch (e) {}
FuzzerInjectionPoint(4);