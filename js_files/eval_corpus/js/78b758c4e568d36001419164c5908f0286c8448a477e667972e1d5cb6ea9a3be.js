
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(2);
v5.numberingSystem = 127;
FuzzerInjectionPoint(3);
new v5(316312341n, v5);
FuzzerInjectionPoint(4);