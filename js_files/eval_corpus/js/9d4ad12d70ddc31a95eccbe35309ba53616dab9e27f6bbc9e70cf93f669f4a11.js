
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = "boolean" + -18674;
FuzzerInjectionPoint(2);
const t1 = this.Intl.Locale;
FuzzerInjectionPoint(3);
const v6 = new t1(v3);
FuzzerInjectionPoint(4);
try { v6.maximize(v6, "boolean"); } catch (e) {}
FuzzerInjectionPoint(5);