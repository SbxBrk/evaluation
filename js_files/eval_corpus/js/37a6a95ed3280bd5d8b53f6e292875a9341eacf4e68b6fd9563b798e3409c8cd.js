
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(Uint16Array, constructor, Uint16Array);
FuzzerInjectionPoint(2);
const v3 = v2.Intl;
FuzzerInjectionPoint(3);
const t2 = v3.Segmenter;
FuzzerInjectionPoint(4);
const v5 = new t2(v3, v2, v2, Uint16Array);
FuzzerInjectionPoint(5);
v5.segment(Uint16Array);
FuzzerInjectionPoint(6);