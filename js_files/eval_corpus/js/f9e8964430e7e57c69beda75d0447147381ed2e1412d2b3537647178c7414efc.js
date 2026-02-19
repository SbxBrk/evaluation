
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -9223372036854775807n;
FuzzerInjectionPoint(2);
const t1 = constructor(9452n, v1--).Intl.NumberFormat;
FuzzerInjectionPoint(3);
t1().formatRange(9452n, v1);
FuzzerInjectionPoint(4);