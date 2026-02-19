
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v4.firstDayOfWeek = "pNTK";
FuzzerInjectionPoint(3);
const v5 = new v4("object", v4);
FuzzerInjectionPoint(4);
const v7 = new Date();
FuzzerInjectionPoint(5);
v7.toLocaleDateString(v5);
FuzzerInjectionPoint(6);