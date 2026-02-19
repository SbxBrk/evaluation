
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
try { v3.supportedValuesOf("object"); } catch (e) {}
FuzzerInjectionPoint(3);