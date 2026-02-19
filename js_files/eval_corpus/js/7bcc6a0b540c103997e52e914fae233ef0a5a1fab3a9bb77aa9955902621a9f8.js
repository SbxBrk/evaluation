
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.DurationFormat;
FuzzerInjectionPoint(2);
const v3 = new t0();
FuzzerInjectionPoint(3);
try { v3.format(); } catch (e) {}
FuzzerInjectionPoint(4);