
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -9223372036854775808n;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v4 = constructor();
FuzzerInjectionPoint(4);
const v5 = v4.Intl;
FuzzerInjectionPoint(5);
const v6 = v5.NumberFormat;
FuzzerInjectionPoint(6);
v6(v5, v4, v4, v5, v6).formatRange(v0, -1073741824n);
FuzzerInjectionPoint(7);