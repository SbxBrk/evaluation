
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("NaN").sub("NaN", "NaN");
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(3);
const v6 = new t0();
FuzzerInjectionPoint(4);
v6.formatToParts(v1);
FuzzerInjectionPoint(5);