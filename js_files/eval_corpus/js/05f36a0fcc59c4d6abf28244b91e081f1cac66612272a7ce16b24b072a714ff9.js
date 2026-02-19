
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
const v2 = v1.delete();
FuzzerInjectionPoint(3);
const t1 = constructor(constructor, constructor, WeakSet, v1, WeakSet).Intl.NumberFormat;
FuzzerInjectionPoint(4);
t1().formatRange(v2, 5.0);
FuzzerInjectionPoint(5);