
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
Object.defineProperty(v4, "region", { enumerable: true, value: 512 });
FuzzerInjectionPoint(3);
const v5 = new v4("object", v4);
FuzzerInjectionPoint(4);
v5.getWeekInfo();
FuzzerInjectionPoint(5);