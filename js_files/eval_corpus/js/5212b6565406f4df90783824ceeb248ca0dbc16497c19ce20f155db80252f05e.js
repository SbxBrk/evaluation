
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.NumberFormat;
FuzzerInjectionPoint(2);
v3.maximumSignificantDigits = 10;
FuzzerInjectionPoint(3);
v3(v3, v3).resolvedOptions(v3, v3);
FuzzerInjectionPoint(4);