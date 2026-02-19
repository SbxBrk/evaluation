
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(2);
const v6 = new t0();
FuzzerInjectionPoint(3);
v6.segment(Uint16Array).containing(3);
FuzzerInjectionPoint(4);