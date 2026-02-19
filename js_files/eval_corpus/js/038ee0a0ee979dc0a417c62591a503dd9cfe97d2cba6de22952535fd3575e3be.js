
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v4.firstDayOfWeek = 330;
FuzzerInjectionPoint(3);
v4.numeric = v4;
FuzzerInjectionPoint(4);
new v4("object", v4);
FuzzerInjectionPoint(5);