
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-16,-16,-16,-16];
FuzzerInjectionPoint(2);
const t1 = constructor(-16, constructor, constructor, v1, constructor).WeakRef;
FuzzerInjectionPoint(3);
const v5 = new t1(v1);
FuzzerInjectionPoint(4);
Date(-16, constructor, -16, v5);
FuzzerInjectionPoint(5);
new Uint16Array(1073741824);
FuzzerInjectionPoint(6);