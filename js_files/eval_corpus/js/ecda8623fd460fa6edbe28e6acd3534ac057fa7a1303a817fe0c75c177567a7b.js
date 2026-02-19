
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.Locale;
FuzzerInjectionPoint(2);
const v4 = new v3("qUN");
FuzzerInjectionPoint(3);
const v5 = v4.maximize();
FuzzerInjectionPoint(4);
v5.getTimeZones(v3, v5);
FuzzerInjectionPoint(5);