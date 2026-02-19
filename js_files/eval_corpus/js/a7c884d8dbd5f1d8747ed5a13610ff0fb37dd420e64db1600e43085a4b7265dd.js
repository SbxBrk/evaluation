
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.RelativeTimeFormat;
FuzzerInjectionPoint(3);
const v3 = v2.prototype;
FuzzerInjectionPoint(4);
try { v3.format(this, v3, v1, v2); } catch (e) {}
FuzzerInjectionPoint(5);