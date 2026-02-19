
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
v4.numberingSystem = "search";
FuzzerInjectionPoint(3);
v4.numeric = v4;
FuzzerInjectionPoint(4);
const v5 = new v4("object", v4);
FuzzerInjectionPoint(5);
v5.getNumberingSystems();
FuzzerInjectionPoint(6);