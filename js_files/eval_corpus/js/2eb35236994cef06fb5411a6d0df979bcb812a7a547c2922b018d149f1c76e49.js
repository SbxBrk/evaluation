
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -9007199254740992;
FuzzerInjectionPoint(2);
v1 /= 9;
FuzzerInjectionPoint(3);
const v4 = constructor();
FuzzerInjectionPoint(4);
const t3 = v4.Intl.NumberFormat;
FuzzerInjectionPoint(5);
t3(v4).formatRangeToParts(v1, -5.026507931272951e+307);
FuzzerInjectionPoint(6);