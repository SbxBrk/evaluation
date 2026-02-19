
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(-9223372036854775807n, constructor, 9452n, 9452n, constructor).Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v7 = t0().formatRange(9452n, -9223372036854775807n);
FuzzerInjectionPoint(3);
v7.concat(v7).italics()[60];
FuzzerInjectionPoint(4);