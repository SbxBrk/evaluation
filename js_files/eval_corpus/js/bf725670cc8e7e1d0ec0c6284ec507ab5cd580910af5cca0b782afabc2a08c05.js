
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1000);
FuzzerInjectionPoint(2);
const v5 = constructor().Intl;
FuzzerInjectionPoint(3);
const v6 = v5.Segmenter;
FuzzerInjectionPoint(4);
const v7 = new v6(1000, v5);
FuzzerInjectionPoint(5);
v7.segment(v2).containing(v2, Uint8Array, v6);
FuzzerInjectionPoint(6);