
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v6.numberingSystem = 256;
FuzzerInjectionPoint(3);
v6.collation = NaN;
FuzzerInjectionPoint(4);
v6.firstDayOfWeek = "pNTK";
FuzzerInjectionPoint(5);
const v7 = new v6("object", v6);
FuzzerInjectionPoint(6);
const v9 = new Date();
FuzzerInjectionPoint(7);
v9.toLocaleDateString(v7);
FuzzerInjectionPoint(8);