
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(6).Intl.DurationFormat;
FuzzerInjectionPoint(2);
v4.milliseconds = 6;
FuzzerInjectionPoint(3);
const v5 = new v4(constructor);
FuzzerInjectionPoint(4);
v5.format(v4);
FuzzerInjectionPoint(5);