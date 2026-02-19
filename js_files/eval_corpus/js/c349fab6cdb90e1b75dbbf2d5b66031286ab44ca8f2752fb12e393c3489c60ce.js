
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.region = "OS";
FuzzerInjectionPoint(2);
const t1 = this.Intl.Locale;
FuzzerInjectionPoint(3);
const v4 = new t1("OS", this);
FuzzerInjectionPoint(4);
v4.minimize();
FuzzerInjectionPoint(5);