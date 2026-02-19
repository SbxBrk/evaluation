
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [168745.61830874463];
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(3);
t0(constructor).formatRangeToParts(v1, 15);
FuzzerInjectionPoint(4);