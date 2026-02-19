
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const t1 = v2.Locale;
FuzzerInjectionPoint(3);
const v4 = new t1("OS");
FuzzerInjectionPoint(4);
const v5 = v4.maximize(this, "OS", v4, v2, v4);
FuzzerInjectionPoint(5);
const t4 = v5.constructor;
FuzzerInjectionPoint(6);
new t4(v5);
FuzzerInjectionPoint(7);