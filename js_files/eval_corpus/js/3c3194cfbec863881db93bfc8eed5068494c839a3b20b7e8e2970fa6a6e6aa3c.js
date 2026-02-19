
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2.220446049250313e-16;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
const t1 = this.Intl.NumberFormat;
FuzzerInjectionPoint(5);
t1().formatRange(v0, v0);
FuzzerInjectionPoint(6);