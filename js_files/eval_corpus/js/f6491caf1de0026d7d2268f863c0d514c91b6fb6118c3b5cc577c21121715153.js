
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9007199254740990,2];
FuzzerInjectionPoint(2);
const v2 = v1.includes();
FuzzerInjectionPoint(3);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(4);
v5.calendar = v2;
FuzzerInjectionPoint(5);
const v6 = new v5("sin", v5);
FuzzerInjectionPoint(6);
v6.getHourCycles(v1);
FuzzerInjectionPoint(7);