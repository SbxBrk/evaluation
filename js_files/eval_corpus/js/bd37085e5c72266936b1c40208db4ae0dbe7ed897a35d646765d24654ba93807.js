
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `bigint${"-1"}1U`;
FuzzerInjectionPoint(2);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(3);
try { new v4(v1); } catch (e) {}
FuzzerInjectionPoint(4);