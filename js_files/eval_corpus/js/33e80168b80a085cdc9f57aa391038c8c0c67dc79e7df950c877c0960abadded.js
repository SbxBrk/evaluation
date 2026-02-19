
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
constructor.nanoseconds = -4;
FuzzerInjectionPoint(2);
const v3 = constructor().Intl;
FuzzerInjectionPoint(3);
const v4 = v3.NumberFormat;
FuzzerInjectionPoint(4);
const t2 = v3.DurationFormat;
FuzzerInjectionPoint(5);
const v6 = new t2();
FuzzerInjectionPoint(6);
v6.formatToParts(constructor).reduceRight(v4);
FuzzerInjectionPoint(7);