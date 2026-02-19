
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
const v4 = constructor(v1, constructor, constructor, Int32Array, Int32Array).Intl;
FuzzerInjectionPoint(3);
const t2 = v4.NumberFormat;
FuzzerInjectionPoint(4);
t2(v4, constructor).formatRange(v1, v1);
FuzzerInjectionPoint(5);