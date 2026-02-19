
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
v3.localeMatcher = v3;
FuzzerInjectionPoint(3);
const v4 = v3.DisplayNames;
FuzzerInjectionPoint(4);
try { new v4(-1n, v3); } catch (e) {}
FuzzerInjectionPoint(5);