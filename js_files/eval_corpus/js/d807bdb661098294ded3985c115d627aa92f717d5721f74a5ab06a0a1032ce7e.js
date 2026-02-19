
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v4 = new t0(2163);
FuzzerInjectionPoint(3);
const v5 = v4.formatToParts;
FuzzerInjectionPoint(4);
try { v5.call(2163); } catch (e) {}
FuzzerInjectionPoint(5);