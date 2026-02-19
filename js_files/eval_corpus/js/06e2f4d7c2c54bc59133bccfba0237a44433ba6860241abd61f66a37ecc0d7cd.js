
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v2.NumberFormat;
FuzzerInjectionPoint(3);
v3(v3, 2.220446049250313e-16, this, v2).formatRange(2.220446049250313e-16, 2.220446049250313e-16);
FuzzerInjectionPoint(4);