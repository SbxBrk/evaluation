
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v3.Segmenter;
FuzzerInjectionPoint(3);
const v5 = new t1(v3, v3, constructor, constructor);
FuzzerInjectionPoint(4);
const t3 = v5.constructor;
FuzzerInjectionPoint(5);
const v7 = new t3();
FuzzerInjectionPoint(6);
v7.segment("call");
FuzzerInjectionPoint(7);
v7.segment(v3).containing(constructor);
FuzzerInjectionPoint(8);