
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.collation = "function";
FuzzerInjectionPoint(2);
const t1 = this.Intl.Locale;
FuzzerInjectionPoint(3);
const v5 = new t1("OS", this);
FuzzerInjectionPoint(4);
v5.maximize().minimize(v5);
FuzzerInjectionPoint(5);