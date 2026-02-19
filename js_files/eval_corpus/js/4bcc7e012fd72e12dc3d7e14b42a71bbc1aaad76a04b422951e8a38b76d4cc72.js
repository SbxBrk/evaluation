
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,2];
FuzzerInjectionPoint(2);
const v1 = v0.includes(v0);
FuzzerInjectionPoint(3);
const v4 = this.Intl;
FuzzerInjectionPoint(4);
const v5 = v4.Locale;
FuzzerInjectionPoint(5);
v5.calendar = v1;
FuzzerInjectionPoint(6);
const v6 = new v5("object", v5);
FuzzerInjectionPoint(7);
v6.getHourCycles(v4, v6, v4, v1);
FuzzerInjectionPoint(8);