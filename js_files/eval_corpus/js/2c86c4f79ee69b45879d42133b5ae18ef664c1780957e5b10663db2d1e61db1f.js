
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v4.language = "XK";
FuzzerInjectionPoint(3);
new v4("sin", v4);
FuzzerInjectionPoint(4);