
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -2147483647n ^ -2147483647n;
FuzzerInjectionPoint(2);
const t1 = this.Intl.NumberFormat;
FuzzerInjectionPoint(3);
t1().formatRange(v1, v1);
FuzzerInjectionPoint(4);