
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,2];
FuzzerInjectionPoint(2);
const v1 = v0.includes(v0, v0);
FuzzerInjectionPoint(3);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(4);
v5.calendar = v1;
FuzzerInjectionPoint(5);
const v6 = new v5("object", v5);
FuzzerInjectionPoint(6);
v6.calendar;
FuzzerInjectionPoint(7);