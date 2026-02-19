
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const t2 = v2.Segmenter;
FuzzerInjectionPoint(4);
const v4 = new t2();
FuzzerInjectionPoint(5);
const t4 = v4.constructor;
FuzzerInjectionPoint(6);
const v6 = new t4();
FuzzerInjectionPoint(7);
new Uint16Array(v6.segment(v2, v1, v6, v2));
FuzzerInjectionPoint(8);