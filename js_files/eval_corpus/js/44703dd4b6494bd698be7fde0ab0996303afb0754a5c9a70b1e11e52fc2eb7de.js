
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(2);
const v5 = new t0();
FuzzerInjectionPoint(3);
const t2 = v5.constructor;
FuzzerInjectionPoint(4);
new t2("ja");
FuzzerInjectionPoint(5);