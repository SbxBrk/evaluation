
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = "boolean" + -Infinity;
FuzzerInjectionPoint(2);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(3);
Object.defineProperty(v5, "calendar", { value: v3 });
FuzzerInjectionPoint(4);
new v5(v3, v5);
FuzzerInjectionPoint(5);