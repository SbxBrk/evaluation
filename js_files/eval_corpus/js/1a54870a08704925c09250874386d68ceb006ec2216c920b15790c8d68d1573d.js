
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v3 = v1.Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v4 = new v3(v3, constructor, v1, v3);
FuzzerInjectionPoint(4);
try { v4.formatToParts(); } catch (e) {}
FuzzerInjectionPoint(5);