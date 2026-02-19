
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [9007199254740990,2];
FuzzerInjectionPoint(2);
const v3 = v2.includes(v2, 731441643);
FuzzerInjectionPoint(3);
const v7 = this.Intl.Locale;
FuzzerInjectionPoint(4);
v7.numeric = Float32Array;
FuzzerInjectionPoint(5);
v7.calendar = v3;
FuzzerInjectionPoint(6);
const v8 = new v7("object", v7);
FuzzerInjectionPoint(7);
v8 * 731441643;
FuzzerInjectionPoint(8);