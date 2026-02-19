
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,2];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
const v1 = v0.includes(v0);
FuzzerInjectionPoint(4);
const v5 = this.Intl.Locale;
FuzzerInjectionPoint(5);
v5.calendar = v1;
FuzzerInjectionPoint(6);
const v6 = new v5("object", v5);
FuzzerInjectionPoint(7);
const t6 = v6.constructor;
FuzzerInjectionPoint(8);
const v8 = new t6(v6);
FuzzerInjectionPoint(9);
v8.toString();
FuzzerInjectionPoint(10);