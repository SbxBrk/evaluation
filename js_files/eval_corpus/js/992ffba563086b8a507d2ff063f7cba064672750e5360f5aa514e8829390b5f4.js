
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(6);
FuzzerInjectionPoint(2);
const v3 = v2[1];
FuzzerInjectionPoint(3);
const v5 = 1379 ** 1379;
FuzzerInjectionPoint(4);
const t1 = this.Intl.NumberFormat;
FuzzerInjectionPoint(5);
t1().formatRange(v5, v3);
FuzzerInjectionPoint(6);