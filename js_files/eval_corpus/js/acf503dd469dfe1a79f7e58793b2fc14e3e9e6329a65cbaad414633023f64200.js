
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.NumberFormat;
FuzzerInjectionPoint(3);
v2(v2, v1).formatToParts();
FuzzerInjectionPoint(4);