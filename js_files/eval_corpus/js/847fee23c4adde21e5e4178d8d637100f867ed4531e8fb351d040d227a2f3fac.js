
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v4 = v2.Intl.DurationFormat;
FuzzerInjectionPoint(3);
v4.nanoseconds = -1.0;
FuzzerInjectionPoint(4);
const v5 = new v4(v2);
FuzzerInjectionPoint(5);
v5.format(v4);
FuzzerInjectionPoint(6);