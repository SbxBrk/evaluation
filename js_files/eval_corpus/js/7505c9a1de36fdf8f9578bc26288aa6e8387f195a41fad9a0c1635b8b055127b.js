
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.Locale;
FuzzerInjectionPoint(2);
const v5 = new v4("lg");
FuzzerInjectionPoint(3);
v5.getWeekInfo(constructor, v4, v5);
FuzzerInjectionPoint(4);