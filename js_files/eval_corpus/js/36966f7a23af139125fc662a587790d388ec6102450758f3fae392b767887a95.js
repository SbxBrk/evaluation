
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v4 = new t0();
FuzzerInjectionPoint(3);
const v5 = v4.format;
FuzzerInjectionPoint(4);
try { v5.call(129); } catch (e) {}
FuzzerInjectionPoint(5);