
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.Locale;
FuzzerInjectionPoint(2);
const v5 = new t0("OS");
FuzzerInjectionPoint(3);
const v6 = v5.getTimeZones;
FuzzerInjectionPoint(4);
try { v6.call(512); } catch (e) {}
FuzzerInjectionPoint(5);