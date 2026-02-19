
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v1.Locale.prototype;
FuzzerInjectionPoint(3);
try { v3.getHourCycles(v1, this, v3, v3); } catch (e) {}
FuzzerInjectionPoint(4);