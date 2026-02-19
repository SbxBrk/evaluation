
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const t1 = v2.Locale;
FuzzerInjectionPoint(3);
const v4 = new t1("Ja");
FuzzerInjectionPoint(4);
v4.getHourCycles(v2, v4, "Ja");
FuzzerInjectionPoint(5);