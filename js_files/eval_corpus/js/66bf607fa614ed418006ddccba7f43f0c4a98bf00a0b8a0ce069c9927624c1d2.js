
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ([9007199254740990,2]).includes(4096, 4096);
FuzzerInjectionPoint(2);
const v7 = this.Intl.Locale;
FuzzerInjectionPoint(3);
v7.numberingSystem = 4096;
FuzzerInjectionPoint(4);
v7.calendar = v3;
FuzzerInjectionPoint(5);
const v8 = new v7("object", v7);
FuzzerInjectionPoint(6);
v8 * 731441643;
FuzzerInjectionPoint(7);