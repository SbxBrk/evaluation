
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(2);
try { new v4(-8.96049990362023, -8.96049990362023); } catch (e) {}
FuzzerInjectionPoint(3);