
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
--v0;
FuzzerInjectionPoint(4);
const v6 = this.Intl.Locale;
FuzzerInjectionPoint(5);
v6.firstDayOfWeek = v0;
FuzzerInjectionPoint(6);
new v6("object", v6);
FuzzerInjectionPoint(7);