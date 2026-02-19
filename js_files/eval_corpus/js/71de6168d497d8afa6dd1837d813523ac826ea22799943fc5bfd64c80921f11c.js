
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v3.numeric = v3;
FuzzerInjectionPoint(3);
const v4 = new v3("object", v3);
FuzzerInjectionPoint(4);
v4.getCalendars(v4, v4, this, "object", this);
FuzzerInjectionPoint(5);