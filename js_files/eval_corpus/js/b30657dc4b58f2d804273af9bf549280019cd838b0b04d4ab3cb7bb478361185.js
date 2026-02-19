
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = "boolean" + -12;
FuzzerInjectionPoint(2);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(3);
try { new v5(v3); } catch (e) {}
FuzzerInjectionPoint(4);