
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(2);
try { new v4(v4, "isExtensible"); } catch (e) {}
FuzzerInjectionPoint(3);