
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(2);
v4.milliseconds = -1929700633;
FuzzerInjectionPoint(3);
const v5 = new v4();
FuzzerInjectionPoint(4);
v5.format(v4);
FuzzerInjectionPoint(5);