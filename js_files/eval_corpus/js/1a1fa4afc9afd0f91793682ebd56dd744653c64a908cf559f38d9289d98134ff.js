
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v4 = new t0();
FuzzerInjectionPoint(3);
try { v4.format(40522, v4); } catch (e) {}
FuzzerInjectionPoint(4);