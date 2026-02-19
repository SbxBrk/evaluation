
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array.numberingSystem = 9907n;
FuzzerInjectionPoint(2);
const t1 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(3);
new t1(Int32Array, Int32Array);
FuzzerInjectionPoint(4);