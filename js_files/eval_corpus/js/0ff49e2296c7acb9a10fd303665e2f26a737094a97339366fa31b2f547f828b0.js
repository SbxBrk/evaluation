
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -9223372036854775808n;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v4 = constructor().Intl;
FuzzerInjectionPoint(4);
const t3 = v4.NumberFormat;
FuzzerInjectionPoint(5);
t3(v4).formatRange(v0, v1);
FuzzerInjectionPoint(6);