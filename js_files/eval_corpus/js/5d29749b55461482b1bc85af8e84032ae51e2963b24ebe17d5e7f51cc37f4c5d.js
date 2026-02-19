
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 8;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v4 = constructor(constructor, v1, v0, v1).Intl;
FuzzerInjectionPoint(4);
const v5 = v4.Segmenter;
FuzzerInjectionPoint(5);
const v6 = new v5();
FuzzerInjectionPoint(6);
const v7 = v6.constructor;
FuzzerInjectionPoint(7);
const v8 = new v7(v7, v5, v1, constructor, v4);
FuzzerInjectionPoint(8);
v8.segment().containing(v0);
FuzzerInjectionPoint(9);