
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.Locale.prototype;
FuzzerInjectionPoint(2);
try { v4.getWeekInfo(); } catch (e) {}
FuzzerInjectionPoint(3);