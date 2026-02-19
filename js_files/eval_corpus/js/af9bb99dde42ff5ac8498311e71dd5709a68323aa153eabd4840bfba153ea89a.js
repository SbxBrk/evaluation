
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl.Locale;
FuzzerInjectionPoint(2);
Object.defineProperty(v4, "region", { enumerable: true, value: 127 });
FuzzerInjectionPoint(3);
const v5 = new v4("object", v4);
FuzzerInjectionPoint(4);
const t3 = v5.constructor;
FuzzerInjectionPoint(5);
new t3(v5);
FuzzerInjectionPoint(6);