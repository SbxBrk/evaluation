
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const t1 = v2.Locale;
FuzzerInjectionPoint(3);
const v4 = new t1("qUN");
FuzzerInjectionPoint(4);
const v5 = v4.maximize();
FuzzerInjectionPoint(5);
v5.getHourCycles(v5, v2);
FuzzerInjectionPoint(6);