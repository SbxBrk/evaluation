
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.weeks = -2.220446049250313e-16;
FuzzerInjectionPoint(2);
const v5 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v6 = new v5(constructor, v5, v5);
FuzzerInjectionPoint(4);
try { v6.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(5);