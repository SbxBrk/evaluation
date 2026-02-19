
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v4.firstDayOfWeek = 127;
FuzzerInjectionPoint(3);
const v5 = new v4("symbol", v4);
FuzzerInjectionPoint(4);
const v6 = v5.constructor;
FuzzerInjectionPoint(5);
new v6(v5, v6);
FuzzerInjectionPoint(6);