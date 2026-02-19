
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-268435456,1000,1265309945];
FuzzerInjectionPoint(2);
const v4 = constructor(v0).Intl.Segmenter;
FuzzerInjectionPoint(3);
try { v4.supportedLocalesOf(v0); } catch (e) {}
FuzzerInjectionPoint(4);