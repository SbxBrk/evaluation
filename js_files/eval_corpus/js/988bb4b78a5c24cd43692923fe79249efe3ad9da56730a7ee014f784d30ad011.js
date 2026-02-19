
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(4);
v5.firstDayOfWeek = v0;
FuzzerInjectionPoint(5);
new v5("object", v5);
FuzzerInjectionPoint(6);