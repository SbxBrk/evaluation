
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array.minutes = Int16Array;
FuzzerInjectionPoint(2);
const t1 = this.Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v4 = new t1();
FuzzerInjectionPoint(4);
v4.formatToParts(Int16Array);
FuzzerInjectionPoint(5);