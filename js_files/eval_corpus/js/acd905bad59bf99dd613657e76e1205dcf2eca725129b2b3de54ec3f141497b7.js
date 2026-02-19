
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.Locale;
FuzzerInjectionPoint(2);
const v5 = new t0("oRW");
FuzzerInjectionPoint(3);
const v6 = v5.getNumberingSystems;
FuzzerInjectionPoint(4);
try { v6.call(0); } catch (e) {}
FuzzerInjectionPoint(5);