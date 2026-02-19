
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
v2.localeMatcher = constructor;
FuzzerInjectionPoint(3);
const v4 = v2.Intl.DurationFormat;
FuzzerInjectionPoint(4);
try { new v4(4.0, v2); } catch (e) {}
FuzzerInjectionPoint(5);