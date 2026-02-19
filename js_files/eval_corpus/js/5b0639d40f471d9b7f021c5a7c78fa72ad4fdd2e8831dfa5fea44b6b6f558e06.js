
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.Locale;
FuzzerInjectionPoint(2);
const v4 = new v3("Ja");
FuzzerInjectionPoint(3);
v4.getCollations("Ja", v3);
FuzzerInjectionPoint(4);