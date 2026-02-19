
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0.0;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const t1 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(4);
t1().formatRange(v1, 1756);
FuzzerInjectionPoint(5);