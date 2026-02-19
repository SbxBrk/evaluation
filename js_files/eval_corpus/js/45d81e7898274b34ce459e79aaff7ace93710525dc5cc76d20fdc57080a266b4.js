
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.DurationFormat;
FuzzerInjectionPoint(2);
try { new v4(6, "MAX_VALUE"); } catch (e) {}
FuzzerInjectionPoint(3);