
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v3 = v1.Intl.ListFormat;
FuzzerInjectionPoint(3);
const v4 = new v3(v1, v1, v3);
FuzzerInjectionPoint(4);
v4.formatToParts();
FuzzerInjectionPoint(5);