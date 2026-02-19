
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([9007199254740990,2]).includes();
FuzzerInjectionPoint(2);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(3);
v5.calendar = v1;
FuzzerInjectionPoint(4);
v5.numeric = v5;
FuzzerInjectionPoint(5);
new v5("object", v5);
FuzzerInjectionPoint(6);