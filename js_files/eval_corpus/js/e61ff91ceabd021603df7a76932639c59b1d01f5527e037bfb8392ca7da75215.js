
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
this.region = "OS";
FuzzerInjectionPoint(2);
const v3 = this.Intl;
FuzzerInjectionPoint(3);
const t2 = v3.Locale;
FuzzerInjectionPoint(4);
const v5 = new t2("HP", this);
FuzzerInjectionPoint(5);
v5.minimize(v5, v3, v5, "OS");
FuzzerInjectionPoint(6);