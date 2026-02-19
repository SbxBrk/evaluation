
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = "boolean" + -Infinity;
FuzzerInjectionPoint(2);
const v6 = this.Intl.Locale;
FuzzerInjectionPoint(3);
v6.calendar = "function";
FuzzerInjectionPoint(4);
new v6(v4, v6);
FuzzerInjectionPoint(5);