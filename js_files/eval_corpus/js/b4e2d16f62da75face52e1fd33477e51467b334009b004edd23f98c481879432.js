
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v4.numberingSystem = "symbol";
FuzzerInjectionPoint(3);
v4.firstDayOfWeek = 127;
FuzzerInjectionPoint(4);
const v5 = new v4("symbol", v4);
FuzzerInjectionPoint(5);
const t4 = v5.constructor;
FuzzerInjectionPoint(6);
new t4(v5);
FuzzerInjectionPoint(7);