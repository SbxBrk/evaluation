
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v3.numeric = v3;
FuzzerInjectionPoint(3);
const v4 = new v3("object", v3);
FuzzerInjectionPoint(4);
const v6 = new Date();
FuzzerInjectionPoint(5);
v6.toLocaleDateString(v4);
FuzzerInjectionPoint(6);