
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(6).Intl.Segmenter;
FuzzerInjectionPoint(2);
const v5 = new t0();
FuzzerInjectionPoint(3);
const v6 = v5.segment;
FuzzerInjectionPoint(4);
try { v6.call(6); } catch (e) {}
FuzzerInjectionPoint(5);