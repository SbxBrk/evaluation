
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = v0 << v0;
FuzzerInjectionPoint(3);
const t1 = this.Intl.Locale;
FuzzerInjectionPoint(4);
const v6 = new t1("OS");
FuzzerInjectionPoint(5);
const v7 = v6.getCalendars;
FuzzerInjectionPoint(6);
try { v7.call(v1); } catch (e) {}
FuzzerInjectionPoint(7);