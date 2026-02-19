
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v4 = v2.NumberFormat(v2, v2, v1, constructor, constructor).formatRange;
FuzzerInjectionPoint(4);
try { v4(); } catch (e) {}
FuzzerInjectionPoint(5);