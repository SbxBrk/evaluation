
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(2);
const v4 = new t0();
FuzzerInjectionPoint(3);
const v6 = v4.segment().containing;
FuzzerInjectionPoint(4);
try { v6.call(); } catch (e) {}
FuzzerInjectionPoint(5);