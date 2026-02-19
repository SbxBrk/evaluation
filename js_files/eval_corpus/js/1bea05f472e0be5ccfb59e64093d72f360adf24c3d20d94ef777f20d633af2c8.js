
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl;
FuzzerInjectionPoint(2);
const v4 = v3.Locale;
FuzzerInjectionPoint(3);
Object.defineProperty(v4, "region", { enumerable: true, value: 127 });
FuzzerInjectionPoint(4);
const v5 = new v4("object", v4);
FuzzerInjectionPoint(5);
v5.minimize("object", v3, "object");
FuzzerInjectionPoint(6);