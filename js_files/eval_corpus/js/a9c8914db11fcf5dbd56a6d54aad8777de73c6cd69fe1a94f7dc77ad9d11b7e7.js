
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1000);
FuzzerInjectionPoint(2);
const t1 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(3);
const v7 = new t1();
FuzzerInjectionPoint(4);
v7.segment(v2).containing(1000);
FuzzerInjectionPoint(5);