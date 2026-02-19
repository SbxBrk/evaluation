
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v2.Locale;
FuzzerInjectionPoint(3);
const v4 = new v3("object");
FuzzerInjectionPoint(4);
v4.toString(v3, this, v4, v2, v2);
FuzzerInjectionPoint(5);