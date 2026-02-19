
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([9007199254740990,2]).includes();
FuzzerInjectionPoint(2);
const v6 = this.Intl.Locale;
FuzzerInjectionPoint(3);
v6.calendar = v2;
FuzzerInjectionPoint(4);
const v7 = new v6("object", v6);
FuzzerInjectionPoint(5);
v7 * 731441643;
FuzzerInjectionPoint(6);