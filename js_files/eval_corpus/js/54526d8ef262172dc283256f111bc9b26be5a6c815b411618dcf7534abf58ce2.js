
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v1.RelativeTimeFormat.prototype;
FuzzerInjectionPoint(3);
try { v3.formatToParts(this, this, v1); } catch (e) {}
FuzzerInjectionPoint(4);