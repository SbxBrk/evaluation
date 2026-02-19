
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(2);
v4.supportedLocalesOf("symbol");
FuzzerInjectionPoint(3);
new v4();
FuzzerInjectionPoint(4);