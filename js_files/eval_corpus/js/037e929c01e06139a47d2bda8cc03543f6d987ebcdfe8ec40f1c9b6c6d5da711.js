
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 127;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
v0--;
FuzzerInjectionPoint(5);
const v7 = this.Intl.Locale;
FuzzerInjectionPoint(6);
Object.defineProperty(v7, "region", { enumerable: true, value: v0 });
FuzzerInjectionPoint(7);
const v8 = new v7("object", v7);
FuzzerInjectionPoint(8);
v8.timeZones;
FuzzerInjectionPoint(9);