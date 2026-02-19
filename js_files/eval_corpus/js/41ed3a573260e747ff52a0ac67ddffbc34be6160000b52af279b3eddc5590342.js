
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v5.collation = NaN;
FuzzerInjectionPoint(3);
v5.firstDayOfWeek = "pNTK";
FuzzerInjectionPoint(4);
const v6 = new v5("object", v5);
FuzzerInjectionPoint(5);
const v8 = new Date();
FuzzerInjectionPoint(6);
v8.toLocaleDateString(v6);
FuzzerInjectionPoint(7);