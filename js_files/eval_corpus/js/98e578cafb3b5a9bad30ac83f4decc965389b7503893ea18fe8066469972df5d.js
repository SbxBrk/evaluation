
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -5.892561542046475e+307;
FuzzerInjectionPoint(2);
v1 /= -536870912;
FuzzerInjectionPoint(3);
const v6 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(4);
v6(v6, v1).formatRangeToParts(1.5295112649694306e+308, v1);
FuzzerInjectionPoint(5);